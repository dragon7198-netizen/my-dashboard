-- My Dashboard 동기화 저장소 설정
-- Supabase > SQL Editor 에 전체를 붙여 넣고 Run 을 한 번 누른다. (다시 실행해도 기록은 지워지지 않는다)
-- 이 파일에는 비밀번호나 키가 없다.

-- 1. 지금 기록: 저장 이름(key) 하나가 한 줄
create table if not exists public.dash_records (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  key        text        not null,
  value      text        not null check (length(value) <= 2000000),
  rev        bigint      not null default 1,      -- 바뀔 때마다 1씩 커지는 번호
  device     text        not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- 올릴 수 있는 저장 이름 목록. 투두이스트 토큰과 캘린더 연결 정보는 목록에 없어서 저장이 거절된다
alter table public.dash_records drop constraint if exists dash_records_key_allowed;
alter table public.dash_records add constraint dash_records_key_allowed check (key in (
  'startpage-memo', 'startpage-todos', 'startpage-ddays', 'startpage-dd-progress', 'startpage-quiz',
  'startpage-study-progress', 'startpage-study-exams', 'startpage-study-linked', 'startpage-study-links',
  'startpage-study-memo', 'startpage-study-goal', 'startpage-study-pick', 'startpage-study-exam-pick',
  'startpage-workout'
));

-- 2. 옛 기록: 바뀌기 전 내용을 이름마다 최근 50개 + 최근 30일은 하루에 하나씩 보관 (실수했을 때 되찾는 용도)
create table if not exists public.dash_history (
  id       bigint generated always as identity primary key,
  user_id  uuid        not null references auth.users (id) on delete cascade,
  key      text        not null,
  value    text        not null,
  rev      bigint      not null,
  device   text        not null,
  saved_at timestamptz not null default now()
);
create index if not exists dash_history_find on public.dash_history (user_id, key, id desc);

-- 3. 번호와 시각은 서버가 정하고, 바뀌기 전 내용을 옛 기록에 남긴다
create or replace function public.dash_before_write() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' then
    new.rev := 1;
    return new;
  end if;
  new.user_id := old.user_id;
  new.key := old.key;
  new.rev := old.rev + 1;
  insert into public.dash_history (user_id, key, value, rev, device)
    values (old.user_id, old.key, old.value, old.rev, old.device);
  delete from public.dash_history h
    where h.user_id = old.user_id and h.key = old.key
      and h.id not in (select x.id from public.dash_history x
                       where x.user_id = old.user_id and x.key = old.key
                       order by x.id desc limit 50)
      and (h.saved_at < now() - interval '30 days'
           or exists (select 1 from public.dash_history y
                      where y.user_id = h.user_id and y.key = h.key and y.id > h.id
                        and y.saved_at::date = h.saved_at::date));
  return new;
end $$;
revoke execute on function public.dash_before_write() from public, anon, authenticated;

drop trigger if exists dash_before_write on public.dash_records;
create trigger dash_before_write before insert or update on public.dash_records
  for each row execute function public.dash_before_write();

-- 4. 잠금: 로그인한 본인의 줄만 읽고 쓸 수 있다. 로그인하지 않으면 아무것도 못 본다
alter table public.dash_records enable row level security;
alter table public.dash_history enable row level security;
revoke all on public.dash_records, public.dash_history from anon, authenticated;
grant select, insert, update on public.dash_records to authenticated;
grant select on public.dash_history to authenticated;

drop policy if exists dash_records_read on public.dash_records;
drop policy if exists dash_records_add on public.dash_records;
drop policy if exists dash_records_edit on public.dash_records;
drop policy if exists dash_history_read on public.dash_history;
create policy dash_records_read on public.dash_records for select to authenticated using ((select auth.uid()) = user_id);
create policy dash_records_add  on public.dash_records for insert to authenticated with check ((select auth.uid()) = user_id);
create policy dash_records_edit on public.dash_records for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy dash_history_read on public.dash_history for select to authenticated using ((select auth.uid()) = user_id);

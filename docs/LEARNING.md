# 배운 내용 (Learning)

## 1. 학습 목표

My Dashboard 프로젝트를 직접 개발하면서 웹 개발의 기초부터 실제 애플리케이션 제작까지 학습한다.

단순히 AI가 작성한 코드를 사용하는 것이 아니라 코드의 구조와 작동 원리를 이해하고 스스로 수정할 수 있는 능력을 기르는 것을 목표로 한다.

## 2. 지금 배울 것

다음 작업 순서(`CURRENT_STATUS.md`)에 맞춰 배운다.

| 순서 | 할 일 | 배울 개념 |
|---|---|---|
| 1 | 브라우저에서 기존 기록 확인 | 브라우저 개발자 도구(F12), `localStorage` 보는 법 |
| 2 | 첫 Git 커밋 | `git init`, `git status`, `git add`, `git commit` |
| 3 | 기록 내보내기·가져오기 | `localStorage`, JSON, 파일 다운로드, 파일 읽기 |

**1. 개발자 도구에서 기록 보기**

브라우저에서 F12 → `Application`(애플리케이션) 탭 → `Local Storage`를 열면 `startpage-`로 시작하는 저장 이름과 내용이 보인다.

**2. Git 처음 시작하기** (`My-Dashboard` 폴더에서 한 번만)

```powershell
git init
git config --global user.name "내 이름"
git config --global user.email "내 이메일"
git add .
git commit -m "프로젝트 시작: 기존 대시보드와 문서"
```

**3. 백업·복원에 쓰일 개념**

- `localStorage.getItem("이름")`: 저장된 글자 꺼내기
- `JSON.stringify(값)`: 목록·객체를 글자로 바꾸기 (저장·내보내기용)
- `JSON.parse(글자)`: 글자를 다시 목록·객체로 바꾸기 (불러오기·가져오기용)
- 파일 다운로드: 글자를 `.json` 파일로 만들어 내려받게 하기
- 파일 읽기: `<input type="file">`로 고른 파일 내용을 읽기

**백업 내보내기에서 새로 쓴 개념** (2026-12-20)

- `localStorage.key(i)`: 저장된 이름을 하나씩 꺼내 `startpage-`로 시작하는 것만 고르기
- `Blob`: 글자를 파일처럼 다루는 상자
- `URL.createObjectURL(blob)` + `<a download>`: 그 상자를 내려받게 하는 임시 주소
- `<dialog>`와 `showModal()`: 화면 위에 뜨는 창
- `try { … } catch (e) { … }`: 오류가 나도 멈추지 않고 안내 문구를 보여 주기

**가져오기 검사에서 새로 쓴 개념** (2026-12-20)

- `<input type="file">`: 내 컴퓨터의 파일 고르기
- `FileReader`와 `readAsText`: 고른 파일의 글자 읽기 (다 읽으면 `onload`가 실행됨)
- 검증(validation): 믿을 수 없는 입력은 쓰기 전에 모양과 내용을 먼저 검사하기
- `return fail(...)`: 문제가 보이면 그 자리에서 멈추기 (조기 반환)

**복원에서 새로 쓴 개념** (2026-12-20)

- 롤백(rollback): 바꾸기 전 값을 보관해 두었다가, 중간에 실패하면 전부 원래대로 되돌리기
- `localStorage.removeItem`: 원래 없던 키를 되돌릴 때는 지우기
- `dialog`의 `cancel` 이벤트와 `preventDefault()`: Esc로 창이 닫히는 것을 막기

## 3. 현재 학습 수준

- 코딩 입문자
- HTML 기초 경험 있음
- Python 기초 경험 있음
- CSS 및 JavaScript 학습 필요
- AI를 활용한 개발 경험 있음

## 4. 용어

- **HTML**: 화면에 무엇이 있는지 적는 언어
- **CSS**: 어떻게 보일지 정하는 언어
- **JavaScript**: 눌렀을 때 무엇을 할지 정하는 언어
- **localStorage**: 브라우저 안의 작은 저장 공간
- **JSON**: 목록과 객체를 글자로 적는 방법
- **PWA**: 앱처럼 설치할 수 있는 웹페이지
- **커밋(commit)**: Git에 남기는 저장 지점

## 5. 학습 분야와 `index.html` 속 실제 예시

`index.html`을 열고 `Ctrl+F`로 예시 단어를 찾아보면 실제로 쓰인 곳을 볼 수 있다.

### HTML
| 개념 | 우리 코드에서 |
|---|---|
| 웹페이지 기본 구조, 태그 | 파일 맨 위 `<head>`, `<body>` |
| 시맨틱 마크업 | 화면마다 `<main class="view">`, 카드마다 `<section class="card">`, 바로가기 `<nav class="links">` |
| 입력 요소와 버튼 | 할 일 입력칸, 메모 `<textarea>`, 토큰 입력칸 `type="password"` |
| 콘텐츠 구조화 | 홈·캘린더·공부·운동·금융 화면이 `id="view-..."`로 나뉨 |

### CSS
| 개념 | 우리 코드에서 |
|---|---|
| 선택자와 속성 | `.card { ... }` 카드 모양 |
| 색 이름(변수) | `:root`의 `--bg`, `--ink`, `--gold` |
| Flexbox | `display: flex` (약 80곳) |
| CSS Grid | `display: grid` (약 50곳), 홈 카드 배치 `.row` |
| 반응형, 미디어 쿼리 | `@media (min-width: 1100px)` 등 30여 곳 |
| 디자인 시스템 | `DESIGN.md`에 정리한 색·여백·모서리 규칙 |

### JavaScript
| 개념 | 우리 코드에서 |
|---|---|
| 변수와 자료형, 함수 | `var TKEY = "startpage-todoist-token"`, `function renderRoutine()` |
| 조건문과 반복문, 배열과 객체 | 할 일 목록, 운동 기록 목록을 돌며 화면에 그리기 |
| DOM 조작 | `document.createElement`로 목록 줄 만들기 |
| 이벤트 처리 | `addEventListener("click", ...)` (약 150곳) |
| 비동기 처리 | `fetch(...).then(...)` (지금은 `async/await` 대신 `.then` 사용) |
| API 연동 | `fetch`로 Open-Meteo 날씨·미세먼지, 투두이스트, 구글 캘린더(Apps Script) |
| SVG 그리기 | 체중·골격근량 변화 그래프 (`createElementNS`로 직접 그림) |

### 데이터 관리
| 개념 | 우리 코드에서 / 상태 |
|---|---|
| localStorage | `startpage-`로 시작하는 저장 이름 (`startpage-memo`, `startpage-workout` 등) |
| JSON | `JSON.stringify`로 저장, `JSON.parse`로 불러오기 |
| 데이터베이스 기초, 사용자 인증, 동기화 | 아직 없음 |
| Supabase | 검토 중 |

### 웹 개발 환경
| 도구 | 상태 |
|---|---|
| VS Code | 사용 중 |
| 브라우저 개발자 도구 | 지금 배울 것 |
| Git | 도입 예정 (첫 커밋 전) |
| GitHub | 도입 예정 |
| Vite | 검토 중 |
| 프로젝트 파일 구조 | `README.md`의 폴더 안내 |

### 앱 개발
| 개념 | 상태 |
|---|---|
| 반응형 웹 | 사용 중, 태블릿 터치 개선 예정 |
| PWA, Service Worker, Web App Manifest | 도입 예정 (3단계) |
| 오프라인 지원 | 도입 예정 |

## 6. 학습 방법

1. 실제 대시보드 기능을 만들면서 학습한다.
2. AI가 작성한 코드를 이해한 후 적용한다.
3. 새로운 개념은 쉬운 예제부터 학습한다.
4. 오류가 발생하면 원인을 먼저 파악한다.
5. 학습한 내용은 이 문서에 기록한다.
6. 이전에 배운 개념을 실제 프로젝트에서 다시 활용한다.

## 7. 학습 진도

**시작 단계**
- [x] 프로젝트 개발 목표 설정
- [x] HTML 기반 대시보드 프로젝트 준비
- [ ] 브라우저 개발자 도구로 기록 보기
- [ ] HTML 구조 이해
- [ ] CSS 레이아웃 이해
- [ ] JavaScript 기본 문법 이해

**진행 단계**
- [ ] Git 활용 (첫 커밋)
- [ ] 데이터 저장 (localStorage, JSON)
- [ ] 파일 내보내기·가져오기
- [ ] DOM 조작
- [ ] 이벤트 처리
- [ ] API 연동
- [ ] 반응형 디자인

**심화 단계** (검토 중인 기술 포함)
- [ ] Vite 활용
- [ ] 데이터베이스 설계
- [ ] Supabase 연동
- [ ] PWA 제작
- [ ] 오프라인 데이터 관리
- [ ] 여러 기기 간 동기화

## 8. Git 기본 순서

한 기능을 만들고 테스트한 뒤에 저장한다.

```powershell
git status
git add .
git commit -m "무엇을 바꿨는지"
```

- `git status`: 바뀐 파일 보기
- `git add .`: 저장할 파일 고르기
- `git commit`: 저장 지점 만들기
- `git log --oneline`: 저장 기록 보기 (나가려면 `q`)

커밋 전에 바뀐 파일에 토큰이나 비밀번호가 없는지 확인한다.

## 9. 학습 기록 작성 양식

새로운 개념을 배울 때 아래 내용을 적는다.

```markdown
### 학습 주제: (배운 개념의 이름)
- 개념 설명: 무엇이고 어떤 역할을 하는지
- 실제 사용 위치: My Dashboard에서 어디에 사용했는지
- 코드 예제: 직접 이해하고 작성한 코드
- 배운 점: 새롭게 알게 된 내용
- 추가로 궁금한 점: 아직 이해하지 못한 부분
```

## 10. 공부 기록

| 날짜 | 배운 것 | 아직 헷갈리는 것 |
|---|---|---|
| | | |

## 11. 학습 원칙

- 코드를 복사하는 것에서 끝내지 않는다.
- 작성된 코드의 역할을 설명할 수 있어야 한다.
- 모르는 개념은 넘어가지 않고 질문한다.
- 실제 프로젝트에 적용하면서 이해한다.
- 학습 속도보다 꾸준한 이해를 우선한다.

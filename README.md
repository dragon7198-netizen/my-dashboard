# My Dashboard

개인 생산성과 일상 관리를 위한 통합형 대시보드 프로젝트

## 프로젝트 소개

My Dashboard는 일정, 할 일, 메모, 운동, 생활 정보 등을 한곳에서 관리하기 위한 개인용 대시보드 애플리케이션이다.

미니멀 모노크롬 디자인을 기반으로 Windows 노트북과 Galaxy Tab S11 Ultra에서 사용할 수 있도록 개발한다.

## 여는 방법

1. `index.html`을 더블클릭하면 브라우저에서 열린다. 설치할 것은 없다.
2. 투두이스트: 홈의 할 일 카드에서 연결 설정을 열고 API 토큰을 입력칸에 넣는다.
3. 구글 캘린더: 캘린더 화면의 연결 설정에서 Apps Script 웹 앱 주소와 비밀번호를 입력칸에 넣는다. (Apps Script 코드는 바깥 폴더의 `구글캘린더-앱스스크립트-코드.txt`)
4. 태블릿 배경화면 모드: 주소 끝에 `?wall`을 붙인다.

## 주의

- **기록은 이 브라우저의 `localStorage`에만 저장된다.** 다른 브라우저나 기기에서는 보이지 않는다.
- 사이드바 아래 **"백업"** 버튼으로 기록을 파일로 내려받을 수 있다. 가져오기(복원) 기능이 생기기 전까지는 **브라우저의 사이트 데이터를 지우지 않는다.** 지우면 할 일, 메모, 운동 기록 등이 사라진다.
- 투두이스트 토큰, 캘린더 연결 주소와 비밀번호는 이 폴더의 어떤 파일에도 적지 않는다. 화면의 입력칸에만 넣는다.
- `backup/original.html`은 고치지 않는다.

## 주요 목표

- 개인 생활 정보 통합 관리
- PC 및 태블릿 환경 지원
- 반응형 웹 애플리케이션
- PWA 설치 지원
- 클라우드 데이터 동기화
- 직접 개발하면서 웹 개발 역량 향상

## 디자인 방향

Minimal · Monochrome · Modern · Clean (자세한 규칙은 `docs/DESIGN.md`)

## 개발 환경

- Windows, Visual Studio Code
- HTML, CSS, JavaScript (`index.html` 한 파일)
- Git (도입 예정)

## 프로젝트 구조

```
My-Dashboard/
├── index.html            실제로 쓰고 고치는 파일
├── README.md             이 문서
├── backup/
│   └── original.html     프로젝트를 시작할 때의 원본. 고치지 않음
└── docs/
    ├── PROJECT.md
    ├── DESIGN.md
    ├── FEATURES.md
    ├── TECH_STACK.md
    ├── CURRENT_STATUS.md
    ├── BACKUP_PLAN.md
    ├── TOUCH_PLAN.md
    ├── LEARNING.md
    └── AI_HANDOFF.md
```

## 개발 로드맵

`docs/PROJECT.md`의 4단계와 같다. 단계마다 노트북과 태블릿에서 테스트한다.

1. **웹 대시보드:** 기존 코드 분석, Git 시작, 기록 백업·복원, 기존 기능 안정화
2. **반응형 웹:** Galaxy Tab S11 Ultra 화면과 터치 최적화
3. **PWA:** 홈 화면 설치, 기본 오프라인 사용
4. **클라우드 연동:** 여러 기기 간 데이터 동기화 (Supabase 검토 중)

## 프로젝트 문서

자세한 프로젝트 정보는 `docs/` 폴더에서 확인할 수 있다.

| 문서 | 설명 |
|---|---|
| `PROJECT.md` | 프로젝트 개요, 개발 단계, 개발 원칙 |
| `DESIGN.md` | 색, 글꼴, 화면 배치 기준 |
| `FEATURES.md` | 있는 기능과 만들 기능 |
| `TECH_STACK.md` | 사용 기술, 데이터가 저장되는 곳, 비밀 정보 규칙 |
| `CURRENT_STATUS.md` | 지금 상태와 다음 할 일 |
| `BACKUP_PLAN.md` | 1단계 백업·복원 계획과 저장 키 목록 |
| `TOUCH_PLAN.md` | 2단계 터치 버튼 44px 계획 |
| `LEARNING.md` | 학습 기록, Git 사용법 |
| `AI_HANDOFF.md` | AI 협업 지침. AI에게 작업을 맡길 때 먼저 보여 줄 문서 |

## 개발 원칙

- 기존 기능을 최대한 유지하고, 허락 없이 지우지 않는다.
- 한 번에 하나씩 기능을 개발한다.
- 코드 변경 이유를 기록한다.
- 안정성과 유지보수성을 중요하게 생각한다.
- AI의 코드를 이해하면서 직접 개발 역량을 키운다.

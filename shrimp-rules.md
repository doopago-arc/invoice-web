# Development Guidelines

AI Agent 작업용 규칙이다. "(예정)"은 아직 없는 파일이다.

## 1. 프로젝트 개요

- 앱: 노션 견적서를 고유 링크로 열람하고 PDF로 내려받는 뷰어
- 스택: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui(Base UI)
- 설치됨: `@notionhq/client` 5.35.2(조회 코드는 `src/lib/notion/`), `@react-pdf/renderer` 4.9.2(PDF 코드는 Task 013에서 작성)
- 미설치: 테스트 도구

## 2. 기준 문서

| 알고 싶은 것 | 읽을 문서 |
|---|---|
| 요구사항, 업무 규칙, 데이터 모델 | `docs/PRD.md` |
| 작업 순서, 완료 조건, 테스트 시나리오, 미결정 항목 | `docs/ROADMAP.md` |
| 코드 구조, 주의할 점 | `CLAUDE.md` |
| Next.js 사용법 | `node_modules/next/dist/docs/` |

- **Next.js 코드를 쓰기 전에 해당 문서를 읽는다.** 기억에 의존하지 않는다.
- 이 문서와 기준 문서가 다르면 기준 문서를 따르고, 이 문서를 고친다.

## 3. 구조

`app/**/page.tsx` → `components/sections` → `components/layout` → `components/common` → `components/ui`

- **아래층에서 위층을 import하지 않는다.**
- 페이지에는 제목과 구역 배치만 둔다. 본문은 `src/components/sections/<영역>/`에 만든다.
- 파일 이름은 `page-header.tsx`, 컴포넌트 이름은 `PageHeader` 형식으로 쓴다.

| 경로 | 담당 |
|---|---|
| `src/app/quotes/[id]/page.tsx` (예정) | 견적서 페이지 |
| `src/app/quotes/[id]/pdf/route.ts` (예정) | PDF 응답 |
| `src/components/sections/quote/` (예정) | 견적서 화면 구역 |
| `src/lib/quote/` (예정) | 타입, 계산, 검사, 공개 조건, PDF 문서 |
| `src/lib/notion/` (예정) | 서버 전용 노션 조회 |
| `src/config/supplier.ts` (예정) | 공급자 정보 |

## 4. 코드 규칙

- 화면 문구, 주석, 문서, 커밋 메시지는 한국어로, 변수명과 함수명은 영어로 쓴다.
- 들여쓰기는 스페이스 2칸을 쓴다.
- 새로 만들기 전에 `src/lib/format.ts`, `PageHeader`, `Container`, `components/ui`를 재사용할 수 있는지 확인한다.
- `metadata.title`에는 페이지 이름만 적는다.
- 링크 모양 버튼:
  - 해야 함: `<Link className={buttonVariants()}>`, `render={<Link href="..." />}`
  - 하면 안 됨: `asChild`
- 색상은 `src/app/globals.css`의 `:root`와 `.dark`에서 함께 바꾼다. Tailwind 설정 파일을 만들지 않는다.

## 5. 기능 구현 규칙

### 금액

- 계산은 `src/lib/quote/calculate.ts`(예정) 한곳에서만 한다. 웹과 PDF는 계산된 값을 받아 표시만 한다.
- 부가세:
  - 해야 함: `Math.floor(supplyAmount / 10)`
  - 하면 안 됨: `supplyAmount * 0.1`
- 음수 금액의 버림 방법은 결정 8번이 정해진 뒤 적용한다.
- 빈 값과 숫자 0을 구분한다. 빈 값을 0으로 바꾸지 않는다.

### 공개 조건

- 처리 순서를 지킨다: 소속 데이터베이스 확인 → 상태 "발행" 확인 → 필수 값 검사 → 계산
- 페이지와 PDF가 같은 함수(`get-published-quote.ts`, 예정)를 쓴다. **PDF 요청에서도 공개 조건을 다시 확인한다.**

| 상황 | 처리 |
|---|---|
| 없음, 미발행, 다른 데이터베이스, 틀린 ID 형식 | `notFound()` |
| 연결 실패, 필수 값 누락, 항목 0개 | 오류를 던져 `error.tsx`로 연결 |
| 미발행이면서 필수 값도 빔 | `notFound()` |

- 열람 불가의 이유를 화면, 탭 제목, 응답 코드, 콘솔에 드러내지 않는다. 견적서 탭 제목은 "견적서"로 고정한다.

### 노션

- 읽기 요청만 쓴다. 접근 키는 서버 코드에서만 읽는다.
- 항목은 "견적 항목" 데이터 소스를 "견적서" 관계로 필터링해 다음 결과가 없을 때까지 읽는다.
  - 하면 안 됨: 견적서의 "견적 항목" 값만 읽기(최대 25개)

### 화면과 PDF

- 폭 360px에서 가로 스크롤 없이 보여야 한다.
- "기간 만료"는 색상만이 아니라 글자로 표시한다.
- 만료 여부는 서버 시간대와 관계없이 한국 날짜로 판정한다.
- PDF 글꼴은 굵기별 TTF/WOFF만 쓴다. 가변 글꼴을 쓰지 않는다. 글꼴과 라이선스는 `src/assets/fonts/`에 함께 둔다.

## 6. Next.js 설정 규칙

- `cacheComponents`가 켜져 있다. `runtime` 설정을 쓰지 않는다.
- `params`는 `<Suspense>` 안에서 읽거나 `loading.tsx`를 쓴다.
- 견적서 조회에 `use cache`를 쓰기 전에 결정 10번(반영과 차단 시점)을 확인한다.
- 페이지를 이동해도 이전 상태가 남는다. 오류, 생성 중, 입력값 상태를 직접 초기화한다.
- `error.tsx`는 `reset`이 아니라 `retry`를 받는다.

## 7. 함께 수정해야 하는 파일

| 변경 | 함께 확인할 파일 |
|---|---|
| 견적서 필드 | `docs/PRD.md`, `types.ts`, 노션 변환, 필수 값 검사, 화면, PDF 문서 |
| 금액, 만료 규칙 | `docs/PRD.md`, `calculate.ts`, 웹과 PDF 표시 |
| 화면에 표시할 내용 | 견적서 화면 구역과 PDF 문서 |
| 안내 문구 | `docs/PRD.md`, `not-found.tsx`, `error.tsx` |
| 환경 변수, 실행 방법, 화면 | `README.md` |
| 라이브러리 | `package.json`, `package-lock.json`, `README.md`, `docs/PRD.md`의 기술 스택 |
| Task 완료 | `tasks/XXX-*.md`, `docs/ROADMAP.md` |
| 구조, 코드 규칙 | `CLAUDE.md`, `shrimp-rules.md` |

## 8. 작업 흐름

1. `docs/ROADMAP.md`에서 Task의 선행 작업과 필요한 결정을 확인한다.
2. `tasks/XXX-description.md`를 만든다. API와 업무 규칙 작업에는 "테스트 체크리스트"를 넣는다.
3. 구현한다.
4. `npm run lint`, `npm run typecheck`를 실행한다.
5. 로드맵의 테스트 시나리오를 Playwright MCP로 실행한다. 대상이 아닌 Task는 완료 조건과 `/dev:ui-check`로 확인한다.
6. 실패하면 고치고 4번부터 다시 한다.
7. 결과를 작업 파일에 기록하고 로드맵에 ✅를 표시한다.
8. **멈추고 다음 지시를 기다린다.**

- 완료 여부의 기준은 `docs/ROADMAP.md`다. 쉬림프 작업은 로드맵 Task를 나눈 실행 목록으로만 쓰고, 이름에 Task 번호를 넣는다. 예: `Task 002: 견적서 타입 정의`
- 저장 훅이 Prettier와 ESLint를 실행한다. 파일을 다시 고치기 전에 바뀐 내용을 읽는다.
- 커밋과 push는 요청받았을 때만 한다.

## 9. AI 판단 기준

- 우선순위: 사용자 지시 → 업무 규칙과 보안 → 기존 코드 방식 → 간결함
- 로드맵의 "결정이 필요한 항목"에 해당하면 **제안값이 있어도 확정하지 말고 사용자에게 묻는다.**
- 해당하지 않는 작은 구현 선택은 기존 코드 방식을 따르고 결과에 알린다.
- PRD에 없는 기능이 필요해 보이면 만들지 말고 제안만 한다.
- Task 004나 005가 실패하면 Phase 2로 넘어가지 않고 대안을 묻는다.

## 10. 금지 사항

- `shadcn add`로 `src/components/ui/`의 기존 파일을 덮어쓰지 않는다.
- `next.config.ts`의 보안 헤더와 `layout.tsx`의 `robots` 설정을 지우지 않는다.
- `.env`, `.env.*`, `secrets/`를 읽지 않는다. 접근 키 값을 코드, 작업 파일, 캡처, 커밋에 남기지 않는다.
- 내부 오류 내용을 화면이나 응답에 넣지 않는다.
- 내비게이션 메뉴, 로그인, 웹 편집, 견적서 목록 등 PRD의 제외 기능을 만들지 않는다.
- 실제 견적서의 내용이나 상태를 시험을 위해 바꾸지 않는다. 시험용 데이터베이스를 쓴다.
- 실행하지 않은 테스트를 통과로 적지 않는다.
- 사용자 확인 없이 `clear_all_tasks`를 실행하지 않는다.

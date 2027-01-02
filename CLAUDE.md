# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

노션에 입력한 견적서를 클라이언트가 웹에서 확인하고 PDF로 내려받는 뷰어입니다. 상세 요구사항은 @docs/PRD.md 참조.

@AGENTS.md

## 명령어

```bash
npm run dev         # 개발 서버 (http://localhost:3000)
npm run build       # 배포용 빌드
npm run lint        # ESLint
npm run format      # Prettier로 전체 파일 정리
npm run typecheck   # 타입 생성(next typegen) 후 타입 검사
npx shadcn add 이름  # UI 부품 추가
```

프로젝트 명령어 (`.claude/commands/`):

- `/dev:check`: lint, build, 타입 검사를 차례로 실행
- `/dev:new-page <경로> <제목>`: 규칙에 맞는 페이지 생성
- `/dev:ui-check [주소]`: Playwright MCP로 화면 크기·테마·콘솔 오류 점검
- `/dev:task-done <Task 번호>`: 완료 조건을 확인하고 로드맵에 ✅ 표시

테스트 도구는 설치되어 있지 않습니다.

## 구조

Next.js 16 App Router, React 19, Tailwind CSS 4, shadcn/ui를 씁니다. 경로 별칭 `@/*`는 `src/*`입니다.

컴포넌트는 계층으로 나뉘며, 아래층은 위층을 import하지 않습니다.

`app/**/page.tsx` → `components/sections` → `components/layout` → `components/common` → `components/ui`

- `sections`와 `layout` 폴더는 아직 없습니다. 필요할 때 만듭니다.
- 페이지는 제목과 `sections`의 구역을 배치합니다.
- 내비게이션 메뉴와 로그인은 없습니다. 견적서는 고유 링크로만 들어옵니다.
- 파일 이름은 `page-header.tsx`, 컴포넌트 이름은 `PageHeader`처럼 씁니다.
- 사이트 이름과 설명은 `src/config/site.ts`에서 관리합니다.
- `not-found.tsx`의 문구는 없는 견적서와 미발행 견적서가 똑같이 보여야 합니다.

### 새로 만들기 전에 재사용할 것

- 날짜·숫자·원화 표시: `src/lib/format.ts`의 `formatDate`, `formatNumber`, `formatCurrency`
- 페이지 제목: `common/page-header.tsx`의 `PageHeader`
- 브라우저 탭 제목: `metadata.title`에 페이지 이름만 적습니다. 사이트 이름은 `app/layout.tsx`가 붙입니다.

## 주의할 점

- **Radix가 아니라 Base UI입니다** (`style: base-nova`). `asChild` 대신 `render={<Link href="..." />}`를 씁니다. 버튼 모양의 링크는 `<Link className={buttonVariants()}>`로 만듭니다.
- **`cacheComponents`와 `partialPrefetching`이 켜져 있습니다.**
  - 데이터 요청은 기본이 동적이며 `use cache`로 캐시합니다. `runtime` 설정은 쓸 수 없습니다.
  - 페이지를 이동해도 이전 화면의 상태가 남습니다. 열린 메뉴나 입력값은 직접 닫거나 비웁니다.
- **`components/ui`를 `shadcn add`로 덮어쓰지 마세요.** 안내 문구를 한국어로 바꿨습니다.
- **브라우저만 아는 값(테마, 쿠키, 화면 폭)은 서버 HTML과 어긋날 수 있습니다.** 테마는 OS 설정을 따르며, 모양 차이는 CSS `dark:`로 처리합니다.
- `next.config.ts`에 검색 노출과 주소 유출을 막는 헤더가 있습니다. 지우지 마세요.
- Tailwind 4는 설정 파일이 없습니다. 색상은 `src/app/globals.css`의 `:root`와 `.dark`에서 바꿉니다. PostCSS가 아니라 `next.config.ts`의 Turbopack 로더로 처리합니다.
- `error.tsx`는 `reset`이 아니라 `retry` prop을 받습니다.
- **`Edit`/`Write`로 저장하면 훅이 실행됩니다** (`.claude/hooks/format-file.mjs`). Prettier로 정리하고 ESLint 오류를 알려주므로 파일 내용이 바뀔 수 있습니다. `components/ui`와 `.md` 파일은 Prettier 대상이 아닙니다.

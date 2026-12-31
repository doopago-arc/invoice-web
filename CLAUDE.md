# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev         # 개발 서버 (http://localhost:3000)
npm run build       # 배포용 빌드
npm run lint        # ESLint
npm run format      # Prettier로 전체 파일 정리
npx tsc --noEmit    # 타입 검사 (별도 스크립트 없음)
npx shadcn add 이름  # UI 부품 추가
```

프로젝트 명령어 (`.claude/commands/`):

- `/dev:check`: lint, 타입 검사, build를 차례로 실행
- `/dev:new-page <경로> <제목>`: 규칙에 맞는 페이지 생성과 메뉴 등록
- `/dev:ui-check [주소]`: Playwright MCP로 화면 크기·테마·콘솔 오류 점검

테스트 도구는 설치되어 있지 않습니다.

## 구조

Next.js 16 App Router, React 19, Tailwind CSS 4, shadcn/ui로 만든 한국어 스타터킷입니다. 경로 별칭 `@/*`는 `src/*`입니다.

컴포넌트는 계층으로 나뉘며, 아래층은 위층을 import하지 않습니다.

`app/**/page.tsx` → `components/sections` → `components/layout` → `components/common` → `components/ui`

- 예외: `ui/sidebar.tsx`는 `common/inline-script.tsx`를 가져다 씁니다.
- 페이지는 제목과 `sections`의 구역을 배치합니다.
- `app/(marketing)`은 헤더+푸터, `app/dashboard`는 사이드바 레이아웃을 씁니다.
- `app/(auth)`는 헤더+푸터 사이의 정중앙에 내용을 놓습니다. 로그인 화면(`/login`)만 있고 실제 인증은 없습니다.
- 파일 이름은 `site-header.tsx`, 컴포넌트 이름은 `SiteHeader`처럼 씁니다.
- 사이트 이름과 메뉴는 `src/config/site.ts`에서 관리합니다. 대시보드 페이지를 추가하면 `dashboardNav`에도 넣습니다 (사이드바와 경로 표시가 읽음).
- 대시보드 숫자는 `src/lib/demo-data.ts`의 예시 데이터입니다. 인증이 없으므로 실제 데이터를 연결하기 전에 추가해야 합니다.

### 새로 만들기 전에 재사용할 것

- 날짜·숫자·원화 표시: `src/lib/format.ts`의 `formatDate`, `formatNumber`, `formatCurrency`
- 페이지 제목: `common/page-header.tsx`의 `PageHeader`
- 브라우저 탭 제목: `metadata.title`에 페이지 이름만 적습니다. 사이트 이름은 `app/layout.tsx`가 붙입니다.

## 주의할 점

- **Radix가 아니라 Base UI입니다** (`style: base-nova`). `asChild` 대신 `render={<Link href="..." />}`를 씁니다. 버튼 모양의 링크는 `<Link className={buttonVariants()}>`로 만듭니다.
- **`cacheComponents`와 `partialPrefetching`이 켜져 있습니다.**
  - 데이터 요청은 기본이 동적이며 `use cache`로 캐시합니다. `runtime` 설정은 쓸 수 없습니다.
  - 페이지를 이동해도 이전 화면의 상태가 남습니다. 열린 메뉴는 링크를 누를 때 직접 닫습니다 (`mobile-nav.tsx`, `app-sidebar.tsx`).
- **`components/ui`를 `shadcn add`로 덮어쓰지 마세요.** 안내 문구를 한국어로 바꿨고, `sidebar.tsx`에는 새로고침 후 열림 상태를 쿠키에서 복원하는 코드를 추가했습니다.
- **브라우저만 아는 값(테마, 쿠키, 화면 폭)은 서버 HTML과 어긋날 수 있습니다.** 기존 방식을 따르세요.
  - CSS `dark:` (`theme-toggle.tsx`), `useIsClient` (`theme-settings.tsx`), `InlineScript` (`sidebar.tsx`)
  - `InlineScript`에는 사용자 입력을 넣지 않습니다.
- Tailwind 4는 설정 파일이 없습니다. 색상은 `src/app/globals.css`의 `:root`와 `.dark`에서 바꿉니다. PostCSS가 아니라 `next.config.ts`의 Turbopack 로더로 처리합니다.
- `error.tsx`는 `reset`이 아니라 `retry` prop을 받습니다.
- **`Edit`/`Write`로 저장하면 훅이 실행됩니다** (`.claude/hooks/format-file.mjs`). Prettier로 정리하고 ESLint 오류를 알려주므로 파일 내용이 바뀔 수 있습니다. `components/ui`와 `.md` 파일은 Prettier 대상이 아닙니다.

# Task 003: 견적서 경로와 빈 페이지 구축

## 명세

`/quotes/[id]` 경로에 제목만 있는 빈 견적서 페이지를 만든다.

관련 기능: F002, F005 / 선행: Task 002

## 관련 파일

- `src/app/quotes/[id]/page.tsx` (생성)
- `src/components/common/page-header.tsx`, `container.tsx` (재사용)
- `src/app/not-found.tsx`, `src/app/error.tsx` (안내 페이지로 그대로 사용)

## 수락 기준

- [x] `npm run lint`, `npm run typecheck`, `npm run build` 통과
- [x] `/quotes/아무값`에서 빈 견적서 페이지가 열림
- [x] 없는 경로에서 열람 불가 안내가 열림
- [x] 360px 가로 스크롤 없음
- [x] 콘솔 오류 없음 (없는 경로의 404 응답 기록은 제외)

## 구현 단계

- [x] 페이지 파일 작성
- [x] 검사와 빌드
- [x] 브라우저 확인과 결과 기록

## 결과

- `npm run lint`, `npm run typecheck`, `npm run build` 통과. `/quotes/[id]`는 부분 사전 렌더링(◐)
- 빌드 결과를 3100번 포트로 실행해 Playwright MCP로 확인 (360×800, 1280×800, 라이트·다크)
  - `/quotes/abc123`, `/quotes/한글`: 200, 제목 "견적서", 탭 제목 "견적서 | 노션 견적서 뷰어"
  - `/no-such-path`, `/quotes`, `/quotes/a/b`: 404, 열람 불가 안내
  - 가로 스크롤 없음. 콘솔 기록은 없는 경로의 404 응답뿐

## 다음 작업에 전달

- 이 페이지는 `params`를 읽지 않음. 처음 `id`를 읽는 작업에서는 `<Suspense>` 안에서 읽거나 `loading.tsx`를 써야 함

# Task 008: 안내·로딩·PDF 버튼 상태 화면 구현

## 명세

더미 데이터로 열람 불가, 불러오기 실패, 불러오는 중, PDF 버튼 상태를 볼 수 있게 한다. 실제 PDF 저장은 Task 014에서 만든다.

관련 기능: F004, F005 / 선행: Task 003, Task 006

## 관련 파일

- `src/app/quotes/[id]/page.tsx`
- `src/components/sections/quote/pdf-download-button.tsx` (생성)
- `src/app/not-found.tsx`, `src/app/error.tsx` (문구 확인)

## 결정 사항

- PDF 생성 실패 문구: "PDF를 만들지 못했습니다. 잠시 후 다시 시도해 주세요." + "다시 시도" 버튼
- 실패는 사라지는 알림이 아니라 페이지 안의 `Alert`로 표시

## 수락 기준

- [x] `sample-unavailable`, `sample-failed`에서 PRD와 같은 안내 문구가 나옴
- [x] `sample-loading`에서 `Skeleton` 로딩 화면이 나온 뒤 견적서가 보임
- [x] "PDF 다운로드" 버튼에 대기, 생성 중, 실패 상태가 있음
- [x] `sample-pdf-failed`에서 오류 문구와 "다시 시도" 버튼이 나옴
- [x] 생성 중에는 중복 클릭이 막힘
- [x] 다른 주소로 이동했다 돌아오면 실패·생성 중 상태가 남지 않음
- [x] `npm run lint`, `npm run typecheck`, `npm run build` 통과

## 구현 단계

- [x] 로딩 화면
- [x] PDF 버튼 상태
- [x] 검사와 브라우저 확인

## 결과

- `pdf-download-button.tsx`는 1.5초 기다리는 흉내만 냄. 파일 저장은 Task 014
- `sample-pdf-failed`는 다시 시도해도 계속 실패함
- 배포용 빌드에서 Playwright MCP로 확인
  - `sample-unavailable`, `sample-failed`: PRD의 안내 문구
  - `sample-loading`: 앱 안에서 이동했을 때 Skeleton이 보인 뒤 합계 ₩13,579 표시
  - 생성 중 세 번 클릭해도 작업 1건, 키보드(Tab, Enter)로 "다시 시도" 가능
  - 실패 상태와 생성 중 상태에서 `/`로 갔다 돌아오면 둘 다 초기 상태

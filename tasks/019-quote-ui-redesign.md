# Task 019: 견적서와 안내 화면 UI/UX 개선

## 명세

견적서를 카드형으로 바꾸고 도장란을 추가하며 PDF 버튼을 화면 하단으로 옮긴다. 다른 화면도 같은 디자인으로 맞춘다.

관련 기능: F003, F004, F005 / 선행: Task 009

## 관련 파일

- `src/components/sections/quote/`
- `src/components/common/notice-card.tsx` (생성)
- `src/app/page.tsx`, `not-found.tsx`, `error.tsx`, `quotes/[id]/page.tsx`

## 수락 기준

- [x] 견적서 구역이 카드형으로 보임
- [x] 비고 아래 가운데에 "위와 같이 견적합니다.", 상호, 대표자, "(인)"이 있음
- [x] PDF 버튼이 합계와 함께 화면 하단에 고정되고 끝에서 마지막 내용을 가리지 않음
- [x] 안내 화면 3개가 같은 카드 모양이며 문구가 그대로임
- [x] `npm run lint`, `npm run typecheck`, `npm run build` 통과

## 구현 단계

- [x] 공통 안내 카드와 안내 화면
- [x] 견적서 구역과 하단 바
- [x] 검사와 브라우저 확인

## 결과

- 배포용 빌드(3100번 포트)에서 Playwright MCP로 12개 주소를 360px·1280px, 라이트·다크로 확인: 가로 넘침 없음
- `sample-many` 360px: 맨 위에서 하단 바가 보이고, 맨 아래에서 비고(아래 끝 672px)가 바(위 끝 688px)에 가리지 않음
- `sample-pdf-failed`: 키보드로 생성 중 → 실패 → 다시 시도, 다른 페이지에 갔다 오면 초기화
- 콘솔 오류는 `sample-failed`의 일부러 낸 오류와 없는 주소의 404뿐
- 사용자 확인 후 도장란을 대표자 옆에서 비고 아래 확인 문구로 옮김. 개발 서버에서 360px·1280px 확인
- PDF 파일의 확인 문구, 상호, 대표자, "(인)"은 Task 013에서 만듦

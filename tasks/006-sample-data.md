# Task 006: 더미 데이터와 공통 표시 규칙 준비

## 명세

화면을 만들 때 쓸 더미 견적서를 만들고, 상태별 더미 주소를 연결한다. 계산과 검사는 만들지 않는다(Task 010).

관련 기능: F003 / 선행: Task 002

## 관련 파일

- `src/lib/quote/sample-quotes.ts` (생성, Task 012에서 삭제)
- `src/app/quotes/[id]/page.tsx` (`<Suspense>` 안에서 `params`를 읽음)
- `src/lib/format.ts` (`formatDate`에 연도 추가)

## 수락 기준

- [x] 정상, 기간 만료, 비고 없음, 긴 항목명, 항목 100개 이상 데이터가 있음
- [x] 더미 주소마다 다른 데이터가 전달됨
- [x] 발행일과 유효기간에 연도가 표시됨
- [x] `npm run lint`, `npm run typecheck`, `npm run build` 통과

## 구현 단계

- [x] 더미 데이터 작성
- [x] 더미 주소 연결
- [x] 검사와 브라우저 확인

## 결과

- 더미 주소: `sample`, `sample-expired`, `sample-no-note`, `sample-long`, `sample-many`, `sample-unavailable`, `sample-failed`, `sample-loading`, `sample-pdf-failed`. 그 밖의 주소는 열람 불가
- 결정 2번(글꼴은 PDF에만 사용)에 따라 웹 글꼴은 바꾸지 않음
- 배포용 빌드(3100번 포트)에서 Playwright MCP로 확인
  - `sample`: "2026년 12월 20일 (일)", "2027년 1월 31일 (일)" 표시
  - `sample-expired`: 다른 견적 번호와 날짜 표시
  - `sample-unavailable`: 열람 불가 안내, `sample-failed`: 불러오기 실패 안내와 "다시 시도"

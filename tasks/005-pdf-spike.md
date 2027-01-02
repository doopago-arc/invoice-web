# Task 005: 한글 PDF 생성 기술 시험

## 명세

`@react-pdf/renderer` 4.9.2가 이 프로젝트의 배포용 빌드에서 동작하는지, 한글과 쪽 나눔이 정상인지 확인한다. 임시 시험 코드(`src/app/pdf-test/`)를 만들어 확인하고, 끝나면 지운다.

관련 기능: F004 / 선행: 없음

## 관련 파일

- `package.json`, `package-lock.json` (라이브러리 추가)
- `src/assets/fonts/` (Pretendard Regular, Bold, 라이선스)
- `src/app/pdf-test/page.tsx`, `src/app/pdf-test/file/route.tsx` (임시, 완료 전에 삭제)

## 수락 기준

- [x] `npm run lint`, `npm run typecheck`, `npm run build` 통과
- [x] `npm run build` 후 `npm start`에서 PDF가 저장됨
- [x] 저장한 PDF를 직접 열었을 때 한글이 깨지거나 행이 잘리지 않음
- [x] 아래 테스트 체크리스트를 실행하고 결과를 기록
- [x] 시험 코드 삭제

## 구현 단계

- [x] 라이브러리 설치와 글꼴 추가
- [x] 시험 코드 작성
- [x] 검사, 빌드, 시나리오 실행
- [x] 사용자 확인 (PDF 모양)
- [x] 시험 코드 제거와 문서 수정

## 테스트 체크리스트

| 분류 | 준비 데이터 → 조작 → 기대 결과 | 결과 |
|---|---|---|
| 정상 | 한글, 숫자, 원화 기호가 든 1쪽 문서 → 저장 링크 클릭 → PDF 1개 저장, 응답 코드 200 | 통과. 1줄, 100줄 각각 파일 1개, 200 |
| 오류 | 글꼴 경로를 틀리게 바꿈 → 저장 링크 클릭 → 200이 아니고 PDF가 저장되지 않음. 오류 형태 기록 | 통과. 500, 저장된 파일 0개 (아래 "결과") |
| 경계값 | 항목 1줄과 100줄 → 각각 저장 → 행 수가 1개, 100개 | 통과. `pdftotext -enc UTF-8`로 추출. 1쪽 1행, 4쪽 100행(001~100, 누락·중복 없음) |
| 권한·노출 | 해당 없음 (견적서 데이터를 쓰지 않는 시험 문서). 공개 조건은 Task 014에서 확인 | 해당 없음 |
| 복구 | 글꼴 경로를 되돌림 → 다시 클릭 → PDF 저장 | 통과. 경로를 되돌려 다시 빌드한 뒤 200, 저장됨 |
| 직접 확인 | PDF 뷰어로 A4 크기, 한글 깨짐, 굵기별 차이, 쪽 경계에서 잘린 행이 없는지 확인 | 사용자 확인. 1줄, 100줄 PDF 모두 정상이라고 알림 |

## 결과

2027-01-02 실행. Playwright MCP, `npm start` 포트 3100.

- `@react-pdf/renderer` 4.9.2는 배포용 빌드와 개발 서버에서 동작함. `next.config.ts` 변경 없음
- `npm run lint`, `npm run typecheck`, `npm run build` 통과
- 모든 쪽의 크기는 `[0 0 595.28 841.89]`(A4), Pretendard Regular와 Bold가 PDF에 포함됨 (에이전트 확인)
- 글꼴 경로가 틀려도 빌드는 성공하고 요청할 때 500(`text/plain`, "PDF를 만들지 못했습니다.")이 남. 서버 기록에는 `ENOENT`가 남음
- 1줄 18,480바이트, 100줄 33,154바이트. 100줄 생성은 start 첫 요청 0.57초, 이후 0.23초
- 확인 후 `src/app/pdf-test/`를 삭제하고 build, lint, typecheck를 다시 실행해 통과

## 다음 작업에 전달

- 글꼴은 `src/assets/fonts/`의 Pretendard Regular, Bold TTF. 라이선스 원문(SIL OFL 1.1)을 같은 폴더에 둠. `process.cwd()` 기준 경로로 `Font.register`에 굵기별 등록
- 띄어쓰기 없는 긴 한글은 기본 동작으로 칸을 넘침. Task 013에서 `Font.registerHyphenationCallback`으로 10자를 넘는 한글 단어만 글자 단위로 나누고 붙임표는 넣지 않음(`hyphen: null`). 아주 긴 영문·숫자 문자열은 시험하지 않음
- 행은 `wrap={false}`, 표 머리글과 쪽 번호는 `fixed`
- 링크로 바로 받으면 생성 실패 때 화면이 오류 문구만 있는 페이지로 바뀜. Task 014에서 페이지를 유지하려면 버튼에서 `fetch`로 받아야 함
- 글꼴 경로가 틀려도 빌드에서는 걸리지 않으므로 PDF를 실제로 만들어 확인해야 함
- 로컬 빌드의 파일 추적 목록에는 두 TTF가 자동으로 포함됨(에이전트 확인). 실제 배포 환경은 Task 017에서 확인하고, 빠지면 `outputFileTracingIncludes`를 검토
- `pdftotext`로 글자를 확인할 때는 `-enc UTF-8`을 붙여야 한글이 나옴

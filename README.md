# 노션 견적서 뷰어

노션에 입력한 견적서를 클라이언트가 웹에서 확인하고 PDF로 내려받는 뷰어입니다.

- 발행자: 노션으로 견적서를 관리하는 1인 사업자·프리랜서
- 클라이언트: 링크를 받아 견적서를 확인하는 고객 (가입과 노션 계정이 필요 없음)

상세 요구사항은 [docs/PRD.md](docs/PRD.md)에 있습니다.

> 노션 견적서를 화면에 보여주고 PDF로 저장하는 핵심 기능을 만들어 Vercel에 배포했습니다. 학습·포트폴리오용이며 공급자 정보는 임시 값입니다.

## 주요 기능

| ID | 기능 | 설명 |
| --- | --- | --- |
| F001 | 노션 견적서 조회 | 노션에서 견적서와 항목을 읽기 전용으로 가져옴 |
| F002 | 고유 링크 열람 | 발행 상태인 견적서만 고유 링크로 열람 |
| F003 | 견적서 표시 | 항목, 공급가액, 부가세, 합계, 만료 여부 표시 |
| F004 | PDF 다운로드 | 웹과 같은 내용을 A4 PDF로 저장 |
| F005 | 예외 안내 | 열람 불가, 불러오기 실패, PDF 생성 실패 안내 |

## 화면

| 화면 | 상태 |
| --- | --- |
| 첫 화면 (`/`) | 고유 링크로 확인하라는 안내 |
| 견적서 페이지 (`/quotes/[id]`) | 노션의 "발행" 견적서 표시와 PDF 저장 (`[id]`는 노션 페이지 ID) |
| 견적서 안내 페이지 | 공통 404·오류 화면에서 안내 |

내비게이션 메뉴는 없고 고유 링크로만 들어옵니다.

## 견적서 보내는 방법

1. 노션에서 견적서와 항목을 입력하고 상태를 "발행"으로 바꿉니다.
2. 견적서의 `고객 링크`를 복사해 시크릿 창에서 확인한 뒤 고객에게 보냅니다.
3. 공개를 멈추려면 상태를 "작성 중"으로 바꿉니다. 새로 열거나 새로고침할 때부터 차단되며, 고객이 이미 받은 PDF는 회수할 수 없습니다.

링크를 아는 사람은 누구나 발행된 견적서를 볼 수 있습니다.

`고객 링크`는 견적서 데이터베이스의 수식 속성입니다. 배포 주소가 바뀌면 수식의 앞 주소도 고쳐야 합니다.

```
"https://invoice-web-lilac-seven.vercel.app/quotes/" + replaceAll(id(), "-", "")
```

## 기술 스택

- Next.js 16.5.3 (App Router), React 19.3.1, TypeScript 5
- Tailwind CSS 4.3.3, shadcn/ui (Base UI), lucide-react
- next-themes (OS의 라이트·다크 설정을 따름), sonner, date-fns
- `@notionhq/client` 5.35.2 (노션 연동, 설치와 동작 확인까지 마침)
- `@react-pdf/renderer` 4.9.2 (PDF 생성, 설치와 동작 확인까지 마침)
- Pretendard 글꼴 (`src/assets/fonts/`, SIL OFL 1.1)

## 설치와 실행

Node.js 22.18 이상이 필요합니다.

```bash
npm install         # 라이브러리 설치
npm run dev         # 개발 서버: http://localhost:3000
npm run lint        # 코드 규칙 검사
npm run typecheck   # 타입 검사
npm run build       # 배포용 빌드
npm start           # 빌드한 결과 실행
```

## 환경 변수

`.env.local`에 넣습니다. 노션 조회 코드(`src/lib/notion/`)가 읽으며, 모두 서버에서만 사용합니다.

ID 두 개는 **데이터베이스 ID가 아니라 데이터 소스 ID**입니다. 노션 주소창에 보이는 값은 데이터베이스 ID이므로 그대로 넣으면 견적서를 찾지 못합니다. 데이터베이스 설정의 "데이터 소스 관리"에서 데이터 소스 ID를 복사합니다.

| 이름 | 내용 |
| --- | --- |
| `NOTION_API_KEY` | 노션 연결(integration) 접근 키 |
| `NOTION_QUOTE_DATA_SOURCE_ID` | "견적서" 데이터 소스 ID |
| `NOTION_ITEM_DATA_SOURCE_ID` | "견적 항목" 데이터 소스 ID |

배포 환경(Vercel)에는 같은 3개를 프로젝트 설정의 Environment Variables에 등록합니다. 값은 저장소에 넣지 않습니다.

## 폴더 구조와 규칙

```
src/
├─ app/                  페이지, 404 화면, 오류 화면
├─ components/
│  ├─ ui/                shadcn 부품
│  ├─ common/            공통 조합
│  └─ providers.tsx      테마와 알림 설정
├─ config/site.ts        사이트 이름과 설명
└─ lib/                  형식 변환 함수
```

화면의 구역은 `components/sections/`에 만듭니다. 아래층은 위층을 가져다 쓰지 않습니다.

`src/components/ui/`의 파일은 안내 문구를 한국어로 바꿨으므로 `shadcn add`로 덮어쓰지 마세요.

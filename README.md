# Next 스타터킷

Next.js, TypeScript, Tailwind CSS, shadcn/ui, lucide-react로 만든 범용 웹 스타터킷입니다.

## 실행 방법

프로젝트 폴더에서 실행합니다.

```bash
npm install     # 라이브러리 설치
npm run dev     # 개발 서버: http://localhost:3000
npm run lint    # 코드 규칙 검사
npm run build   # 배포용 빌드
```

## 화면

| 주소 | 내용 |
| --- | --- |
| `/` | 소개 첫 화면 |
| `/about` | 기술 스택과 폴더 구조 |
| `/dashboard` | 대시보드 (예시 데이터) |
| `/dashboard/settings` | 테마 설정 |

> 주의: 로그인 기능이 없어 대시보드는 누구나 열 수 있습니다. 실제 데이터를 넣기 전에 인증을 추가하세요.

## 폴더 구조와 규칙

```
src/
├─ app/                  주소와 연결되는 페이지
│  ├─ (marketing)/       헤더 + 푸터 레이아웃 (괄호 이름은 주소에 없음)
│  └─ dashboard/         사이드바 레이아웃
├─ components/
│  ├─ ui/                0층: shadcn 부품
│  ├─ common/            1층: 공통 조합
│  ├─ layout/            2층: 헤더, 푸터, 사이드바
│  └─ sections/          3층: 화면의 구역
├─ config/site.ts        사이트 이름과 메뉴
├─ hooks/                공용 hook
└─ lib/                  형식 변환 함수, 예시 데이터
```

아래층은 위층을 가져다 쓰지 않습니다. 파일 이름은 `site-header.tsx`, 컴포넌트 이름은 `SiteHeader`처럼 씁니다.

## 바꾸는 방법

| 하고 싶은 일 | 방법 |
| --- | --- |
| 사이트 이름, 메뉴 | `src/config/site.ts` 수정 |
| 색상 | `src/app/globals.css`의 `:root`와 `.dark` 수정 |
| 페이지 추가 | `src/app/(marketing)/이름/page.tsx` 만들기 |
| 부품 추가 | `npx shadcn add 이름` |
| 대시보드 제거 | `app/dashboard`, `sections/dashboard`, `app-sidebar.tsx`, `dashboard-header.tsx` 삭제 후 `site.ts`와 첫 화면의 대시보드 링크 제거 |

`src/components/ui/`의 파일은 일부를 직접 수정했으므로 `shadcn add`로 덮어쓰지 마세요.

- 안내 문구를 한국어로 바꿨습니다. 다시 생성하면 영어로 돌아갑니다.
- `sidebar.tsx`에는 새로고침 후 열림 상태를 쿠키에서 복원하는 코드를 추가했습니다. 다시 생성하면 이 기능이 사라집니다.

## 필요할 때 추가하면 좋은 라이브러리

| 용도 | 라이브러리 |
| --- | --- |
| 화면 사이의 상태 공유 | zustand |
| 서버 데이터 요청과 캐시 | TanStack Query |
| 폼과 입력 검사 | react-hook-form + zod |

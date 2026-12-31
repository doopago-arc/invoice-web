---
description: "스타터킷 규칙에 맞는 새 페이지를 만들고 메뉴에 등록합니다"
argument-hint: "<경로> <제목>  예: dashboard/users 사용자 관리"
---

# Claude 명령어: New Page

스타터킷 규칙에 맞는 새 페이지를 만듭니다.

입력값: `$ARGUMENTS`

## 사용법

```
/dev:new-page dashboard/users 사용자 관리
/dev:new-page pricing 요금 안내
```

첫 번째 값은 경로, 나머지는 제목입니다. 하나라도 빠졌으면 작업하기 전에 물어봅니다.

## 프로세스

1. 위치 결정
   - 경로가 `dashboard/`로 시작하면 `src/app/dashboard/...`
   - 그 외에는 `src/app/(marketing)/...`
2. 같은 경로에 페이지가 이미 있으면 덮어쓰지 말고 중단한 뒤 알립니다.
3. 코드를 쓰기 전에 읽기
   - `node_modules/next/dist/docs/`의 페이지 관련 문서
   - 같은 종류의 기존 페이지
     - 대시보드: `src/app/dashboard/settings/page.tsx`
     - 마케팅: `src/app/(marketing)/about/page.tsx` (`space-y-6 py-10` 래퍼)
4. 파일 만들기
   - `page.tsx`: `metadata`의 제목과 `components/common/page-header.tsx`의 `PageHeader`를 사용합니다.
   - 본문: `src/components/sections/dashboard/` 또는 `src/components/sections/marketing/`에 구역 컴포넌트로 만들고, 페이지는 배치만 합니다.
5. `src/config/site.ts` 메뉴 등록
   - 대시보드 페이지: `dashboardNav`에 제목, 주소, `lucide-react` 아이콘을 추가합니다.
   - 마케팅 페이지: `mainNav`에 넣을지 물어봅니다.
6. `npm run lint`와 `npx tsc --noEmit`로 확인합니다.

## 참고사항

- 계층 규칙과 주의할 점은 `CLAUDE.md`를 따릅니다.
- 요청하지 않은 기능은 넣지 않습니다. 내용이 정해지지 않았으면 간단한 예시 구역만 만듭니다.
- 마지막에 만든 파일, 바꾼 파일, 접속할 주소를 알려줍니다.

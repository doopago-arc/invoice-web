---
description: "lint, build, 타입 검사를 차례로 실행하고 결과를 쉽게 설명합니다"
allowed-tools:
  [
    "Bash(npm run lint)",
    "Bash(npx tsc --noEmit)",
    "Bash(npm run build)",
  ]
---

# Claude 명령어: Check

커밋하기 전에 코드에 문제가 없는지 한 번에 점검합니다.

## 사용법

```
/dev:check
```

## 프로세스

아래 명령을 순서대로 실행합니다. 하나가 실패해도 나머지를 모두 실행해 문제를 한 번에 모읍니다.

1. `npm run lint`: 코드 규칙 검사
2. `npm run build`: 배포용 빌드
3. `npx tsc --noEmit`: 타입 검사 (`LayoutProps` 같은 타입은 build가 만들므로 build 다음에 실행)

## 결과 보고

- 세 항목의 통과 여부를 표로 보여줍니다.
- 오류와 경고는 뜻, 원인, 고치는 방법 순서로 쉽게 설명하고 파일 위치를 함께 알려줍니다.
- 원인이 같은 오류는 묶어서 설명합니다.

## 참고사항

- 코드를 마음대로 고치지 않습니다. 문제가 있으면 고칠지 먼저 물어봅니다.
- 실행하지 못한 검사는 통과로 표시하지 않습니다.

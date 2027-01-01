---
description: "Playwright로 화면 크기와 테마별 모습, 콘솔 오류를 점검합니다"
argument-hint: "[주소]  예: /없는-주소 (생략하면 /)"
allowed-tools:
  [
    "Bash(npm run dev)",
    "mcp__playwright__browser_navigate",
    "mcp__playwright__browser_resize",
    "mcp__playwright__browser_emulate_media",
    "mcp__playwright__browser_snapshot",
    "mcp__playwright__browser_take_screenshot",
    "mcp__playwright__browser_console_messages",
    "mcp__playwright__browser_click",
    "mcp__playwright__browser_close",
  ]
---

# Claude 명령어: UI Check

실제 브라우저에서 화면이 깨지지 않는지 점검합니다.

점검할 주소: `$ARGUMENTS` (비어 있으면 `/`)

## 사용법

```
/dev:ui-check
/dev:ui-check /없는-주소
```

## 프로세스

1. `http://localhost:3000`이 열리는지 확인합니다. 꺼져 있으면 `npm run dev`를 백그라운드로 실행합니다.
2. 아래 4가지 조합마다 화면 크기(`browser_resize`)와 색상 모드(`browser_emulate_media`)를 바꾸고 전체 화면을 캡처합니다.

   | 기기 | 크기 | 색상 모드 |
   |---|---|---|
   | 휴대폰 | 360×800 | 라이트, 다크 |
   | PC | 1280×800 | 라이트, 다크 |

3. 캡처를 직접 열어 보고 확인합니다.
   - 가로 스크롤이 생기는지 (화면 밖으로 넘치는 요소)
   - 글자가 잘리거나 겹치는지
   - 다크 모드에서 글자가 배경에 묻히는지
4. 콘솔 오류를 확인합니다. 특히 hydration 불일치(서버가 만든 화면과 브라우저 화면이 다른 오류)를 봅니다.
5. 1단계에서 직접 켠 서버만 종료하고 브라우저를 닫습니다.

## 결과 보고

- 문제를 심각한 순서로 보고하고, 어느 조합에서 생겼는지 알려줍니다.
- 문제가 없으면 무엇을 확인했는지 알려줍니다.

## 참고사항

- 이 프로젝트의 주소(`localhost:3000`)만 점검합니다.
- 코드를 마음대로 고치지 않습니다.
- 색상 모드를 바꿔도 화면이 그대로면, 브라우저에 예전 테마가 저장된 것입니다. localStorage의 `theme` 값을 지워야 하므로 사용자에게 알립니다.
- 캡처 파일은 `.playwright-mcp/` 폴더에 저장합니다.

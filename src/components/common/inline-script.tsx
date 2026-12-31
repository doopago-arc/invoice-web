"use client";

// 화면이 처음 그려지기 전에 실행할 짧은 스크립트를 HTML에 넣습니다.
// 서버가 만든 HTML에서만 실행되고, 브라우저에서 다시 그릴 때는 일반 글자로 취급해
// React의 <script> 경고를 막습니다.
// 주의: html에는 우리가 직접 작성한 코드만 넣으세요. 사용자 입력을 넣으면 XSS 위험이 있습니다.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

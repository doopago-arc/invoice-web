"use client";

import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// 테마 스크립트는 서버에서 만든 HTML에서만 실행되면 됩니다.
// 브라우저에서는 일반 글자로 취급해 React의 <script> 경고를 막습니다.
const scriptProps =
  typeof window === "undefined" ? undefined : ({ type: "text/plain" } as const);

// 앱 전체에 적용되는 설정 모음
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class" // <html>에 dark 클래스를 붙여 테마를 바꿉니다
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster richColors />
    </ThemeProvider>
  );
}

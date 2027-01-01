"use client"; // 오류 화면은 브라우저에서 동작해야 합니다

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 실제 서비스에서는 오류 수집 도구로 보내세요.
    console.error(error);
  }, [error]);

  // 내부 정보가 새지 않도록 오류 내용은 화면에 보여주지 않습니다.
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">견적서를 불러오지 못했습니다.</h1>
      <p className="text-muted-foreground">잠시 후 다시 시도해 주세요.</p>
      <Button onClick={() => retry()}>다시 시도</Button>
    </main>
  );
}

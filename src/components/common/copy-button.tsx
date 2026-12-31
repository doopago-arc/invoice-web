"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { useCopyToClipboard } from "usehooks-ts";

import { Button } from "@/components/ui/button";

// 누르면 글자를 클립보드에 복사하고 결과를 알림으로 보여줍니다.
export function CopyButton({ text }: { text: string }) {
  const [, copy] = useCopyToClipboard();

  async function handleCopy() {
    // copy는 실패해도 오류를 던지지 않고 false를 돌려줍니다.
    const ok = await copy(text);
    if (ok) toast.success("복사했습니다.");
    else toast.error("복사하지 못했습니다. 직접 선택해서 복사해 주세요.");
  }

  return (
    <Button variant="ghost" size="icon-sm" onClick={handleCopy} aria-label="복사">
      <Copy />
    </Button>
  );
}

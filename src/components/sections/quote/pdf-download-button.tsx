"use client"; // 버튼을 누르면 화면 상태가 바뀌므로 브라우저에서 동작해야 합니다

import { DownloadIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { formatCurrency } from "@/lib/format";

const FAILURE_MESSAGE = "PDF를 만들지 못했습니다. 잠시 후 다시 시도해 주세요.";

// 화면 아래의 합계와 PDF 버튼입니다. PDF 버튼의 대기, 생성 중, 실패 상태를 보여줍니다.
// 아직 파일은 저장하지 않고 잠시 기다리기만 합니다. 실제 저장은 Task 014에서 만듭니다.
export function PdfDownloadButton({
  total,
  simulateFailure = false,
}: {
  total: number;
  simulateFailure?: boolean;
}) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 다른 페이지로 이동해도 이 화면은 숨겨진 채 남으므로, 숨겨질 때 상태를 비웁니다.
  useLayoutEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      setIsGenerating(false);
      setHasFailed(false);
    };
  }, []);

  function handleDownload() {
    setIsGenerating(true);
    timerRef.current = setTimeout(() => {
      setIsGenerating(false);
      setHasFailed(simulateFailure);
    }, 1500);
  }

  return (
    <div className="space-y-3 rounded-xl bg-card px-5 py-3 shadow-lg ring-1 ring-foreground/10 sm:px-6 dark:ring-foreground/25">
      {/* 눈에는 보이지 않고 화면 낭독기에 진행 상황을 알립니다.
          맨 앞에 두어야 아래쪽에 빈 간격이 생기지 않습니다 */}
      <p role="status" className="sr-only">
        {isGenerating ? "PDF를 만들고 있습니다." : ""}
      </p>
      {hasFailed && (
        <Alert variant="destructive" className="py-3">
          <AlertDescription className="space-y-2">
            <p>{isGenerating ? "다시 만드는 중입니다." : FAILURE_MESSAGE}</p>
            <Button
              variant="outline"
              className="h-11 w-full px-6 text-foreground data-disabled:opacity-50 sm:w-auto"
              disabled={isGenerating}
              focusableWhenDisabled
              onClick={handleDownload}
            >
              다시 시도
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="tabular-nums">
          <span className="block text-xs text-muted-foreground">합계</span>
          <span className="text-lg font-bold whitespace-nowrap">
            {formatCurrency(total)}
          </span>
        </p>
        {/* focusableWhenDisabled: 생성 중에 클릭은 막되 키보드 초점은 유지합니다 */}
        <Button
          size="lg"
          className="ml-auto h-11 grow px-5 data-disabled:opacity-50 sm:grow-0"
          disabled={isGenerating}
          focusableWhenDisabled
          onClick={handleDownload}
        >
          {isGenerating ? (
            <Spinner aria-hidden="true" />
          ) : (
            <DownloadIcon aria-hidden="true" />
          )}
          {isGenerating ? "PDF 생성 중" : "PDF 다운로드"}
        </Button>
      </div>
    </div>
  );
}

"use client"; // 버튼을 누르면 화면 상태가 바뀌므로 브라우저에서 동작해야 합니다

import { DownloadIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const FAILURE_MESSAGE = "PDF를 만들지 못했습니다. 잠시 후 다시 시도해 주세요.";

// PDF 버튼의 대기, 생성 중, 실패 상태를 보여줍니다.
// 아직 파일은 저장하지 않고 잠시 기다리기만 합니다. 실제 저장은 Task 014에서 만듭니다.
export function PdfDownloadButton({
  simulateFailure = false,
}: {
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
    <div className="space-y-3 sm:flex sm:max-w-xs sm:flex-col sm:items-end">
      {/* focusableWhenDisabled: 생성 중에 클릭은 막되 키보드 초점은 유지합니다 */}
      <Button
        size="lg"
        className="w-full data-disabled:opacity-50 sm:w-auto"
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

      {/* 눈에는 보이지 않고 화면 낭독기에 진행 상황을 알립니다 */}
      <p role="status" className="sr-only">
        {isGenerating ? "PDF를 만들고 있습니다." : ""}
      </p>

      {hasFailed && (
        <Alert variant="destructive">
          <AlertDescription className="space-y-2">
            <p>{isGenerating ? "다시 만드는 중입니다." : FAILURE_MESSAGE}</p>
            <Button
              variant="outline"
              className="data-disabled:opacity-50"
              disabled={isGenerating}
              focusableWhenDisabled
              onClick={handleDownload}
            >
              다시 시도
            </Button>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

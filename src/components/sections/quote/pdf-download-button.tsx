"use client"; // 버튼을 누르면 화면 상태가 바뀌므로 브라우저에서 동작해야 합니다

import { DownloadIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { formatCurrency } from "@/lib/format";

const FAILURE_MESSAGE = "PDF를 만들지 못했습니다. 잠시 후 다시 시도해 주세요.";

// 서버가 응답 헤더에 적어 준 파일 이름을 읽습니다
function readFileName(response: Response) {
  const header = response.headers.get("Content-Disposition") ?? "";
  const encoded = header.split("filename*=UTF-8''")[1];
  return encoded ? decodeURIComponent(encoded) : "견적서.pdf";
}

// 받은 파일을 브라우저의 다운로드로 저장합니다
function saveFile(file: Blob, fileName: string) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  // 바로 지우면 저장이 시작되기 전에 주소가 사라질 수 있습니다
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

// 화면 아래의 합계와 PDF 버튼입니다. PDF 버튼의 대기, 생성 중, 실패 상태를 보여줍니다.
export function PdfDownloadButton({
  quoteId,
  total,
}: {
  quoteId: string;
  total: number;
}) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  // 진행 중인 요청. 화면이 다시 그려지기 전의 두 번 클릭도 막습니다.
  const requestRef = useRef<AbortController>(null);

  // 다른 페이지로 이동해도 이 화면은 숨겨진 채 남으므로, 숨겨질 때 상태를 비웁니다.
  useLayoutEffect(() => {
    return () => {
      requestRef.current?.abort();
      requestRef.current = null;
      setIsGenerating(false);
      setHasFailed(false);
    };
  }, []);

  async function handleDownload() {
    if (requestRef.current) {
      return;
    }
    const request = new AbortController();
    requestRef.current = request;
    setIsGenerating(true);

    let failed = false;
    try {
      const response = await fetch(`/quotes/${quoteId}/pdf`, {
        cache: "no-store",
        signal: request.signal,
      });
      // 그사이 비공개가 되었거나(404) 불러오지 못하면(503),
      // 페이지를 다시 열어 서버가 알맞은 안내 화면을 보여주게 합니다
      if (response.status === 404 || response.status === 503) {
        window.location.reload();
        return;
      }
      if (!response.ok) {
        throw new Error("PDF 응답 실패");
      }
      saveFile(await response.blob(), readFileName(response));
    } catch {
      failed = true;
    }

    // 화면을 벗어나 취소한 요청이면 상태를 바꾸지 않습니다
    if (request.signal.aborted) {
      return;
    }
    requestRef.current = null;
    setIsGenerating(false);
    setHasFailed(failed);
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

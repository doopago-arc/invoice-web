import { PdfDownloadButton } from "@/components/sections/quote/pdf-download-button";
import { QuoteHeader } from "@/components/sections/quote/quote-header";
import { QuoteItems } from "@/components/sections/quote/quote-items";
import { QuoteParties } from "@/components/sections/quote/quote-parties";
import { QuoteSummary } from "@/components/sections/quote/quote-summary";
import type { QuoteView as Quote } from "@/lib/quote/types";

// 견적서 한 건의 구역을 순서대로 배치합니다.
export function QuoteView({
  quote,
  pdfFails,
}: {
  quote: Quote;
  pdfFails?: boolean;
}) {
  return (
    // wrap-anywhere: 띄어쓰기 없는 긴 글자도 화면 밖으로 넘치지 않게 합니다
    <div className="space-y-8 wrap-anywhere">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <QuoteHeader quote={quote} />
        <PdfDownloadButton key={quote.id} simulateFailure={pdfFails} />
      </div>
      <QuoteParties clientName={quote.clientName} />
      <QuoteItems items={quote.items} />
      <QuoteSummary quote={quote} />
    </div>
  );
}

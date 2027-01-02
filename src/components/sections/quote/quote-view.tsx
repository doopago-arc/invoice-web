import { PdfDownloadButton } from "@/components/sections/quote/pdf-download-button";
import { QuoteHeader } from "@/components/sections/quote/quote-header";
import { QuoteItems } from "@/components/sections/quote/quote-items";
import { QuoteParties } from "@/components/sections/quote/quote-parties";
import { QuoteSignature } from "@/components/sections/quote/quote-signature";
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
    <div className="mx-auto max-w-3xl space-y-4 wrap-anywhere">
      <QuoteHeader quote={quote} />
      <QuoteParties clientName={quote.clientName} />
      <QuoteItems items={quote.items} />
      <QuoteSummary quote={quote} />
      <QuoteSignature />
      {/* sticky: 스크롤하는 동안 화면 아래에 붙고, 끝에서는 제자리에 놓입니다 */}
      <div className="sticky bottom-4 z-10">
        <PdfDownloadButton
          key={quote.id}
          total={quote.total}
          simulateFailure={pdfFails}
        />
      </div>
    </div>
  );
}

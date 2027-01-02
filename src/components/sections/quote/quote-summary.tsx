import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/format";
import type { QuoteView } from "@/lib/quote/types";

// 공급가액, 부가세, 합계와 비고를 보여줍니다.
export function QuoteSummary({ quote }: { quote: QuoteView }) {
  return (
    <div className="space-y-6">
      <dl className="ml-auto grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-2 tabular-nums sm:w-72">
        <dt className="text-muted-foreground">공급가액</dt>
        <dd className="text-right">{formatCurrency(quote.supplyAmount)}</dd>
        <dt className="text-muted-foreground">부가세</dt>
        <dd className="text-right">{formatCurrency(quote.vat)}</dd>
        <Separator className="col-span-2" />
        <dt className="font-semibold">합계</dt>
        <dd className="text-right text-lg font-semibold">
          {formatCurrency(quote.total)}
        </dd>
      </dl>

      {/* 비고는 선택 입력이라 없으면 구역 자체를 만들지 않습니다 */}
      {quote.note && (
        <section aria-labelledby="quote-note-title" className="space-y-2">
          <h2 id="quote-note-title" className="font-medium">
            비고
          </h2>
          <p className="whitespace-pre-line text-muted-foreground">
            {quote.note}
          </p>
        </section>
      )}
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import type { QuoteView } from "@/lib/quote/types";

// 공급가액, 부가세, 합계와 비고를 보여줍니다.
export function QuoteSummary({ quote }: { quote: QuoteView }) {
  return (
    <div className="space-y-4">
      <section aria-label="금액 합계">
        <Card className="shadow-sm">
          <CardContent>
            <dl className="space-y-2 tabular-nums">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">공급가액</dt>
                <dd>{formatCurrency(quote.supplyAmount)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">부가세</dt>
                <dd>{formatCurrency(quote.vat)}</dd>
              </div>
              <div className="-mx-3 flex flex-wrap items-center justify-between gap-x-4 rounded-lg bg-primary px-3 py-4 text-primary-foreground">
                <dt className="font-semibold">합계</dt>
                <dd className="ml-auto text-2xl font-bold whitespace-nowrap">
                  {formatCurrency(quote.total)}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </section>

      {/* 비고는 선택 입력이라 없으면 구역 자체를 만들지 않습니다 */}
      {quote.note && (
        <section aria-labelledby="quote-note-title">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>
                <h2 id="quote-note-title">비고</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-muted-foreground">
                {quote.note}
              </p>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}

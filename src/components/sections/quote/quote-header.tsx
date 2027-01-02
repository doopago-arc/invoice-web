import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import type { QuoteView } from "@/lib/quote/types";

// 제목, 견적 번호, 발행일, 유효기간을 보여줍니다.
export function QuoteHeader({ quote }: { quote: QuoteView }) {
  return (
    <Card className="shadow-sm [--card-spacing:--spacing(5)]">
      <CardContent className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          {/* 색을 구분하기 어려워도 알 수 있도록 글자로 표시합니다 */}
          {quote.isExpired && <Badge variant="destructive">기간 만료</Badge>}
          <PageHeader title="견적서" description={quote.quoteNumber} />
        </div>
        <dl className="grid gap-x-8 gap-y-3 min-[400px]:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">발행일</dt>
            <dd className="font-medium">{formatDate(quote.issueDate)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">유효기간</dt>
            <dd className="font-medium">{formatDate(quote.validUntil)}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

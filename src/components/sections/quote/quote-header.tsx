import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import type { QuoteView } from "@/lib/quote/types";

// 제목, 견적 번호, 발행일, 유효기간을 보여줍니다.
export function QuoteHeader({ quote }: { quote: QuoteView }) {
  return (
    <div className="space-y-3">
      <PageHeader title="견적서" description={quote.quoteNumber} />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted-foreground">발행일</dt>
        <dd>{formatDate(quote.issueDate)}</dd>
        <dt className="text-muted-foreground">유효기간</dt>
        <dd className="flex flex-wrap items-center gap-2">
          {formatDate(quote.validUntil)}
          {/* 색을 구분하기 어려워도 알 수 있도록 글자로 표시합니다 */}
          {quote.isExpired && <Badge variant="destructive">기간 만료</Badge>}
        </dd>
      </dl>
    </div>
  );
}

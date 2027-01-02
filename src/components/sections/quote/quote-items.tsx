import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { QuoteItemView } from "@/lib/quote/types";

// 항목표입니다. 좁은 화면에서는 "수량"과 "단가" 칸을 숨기고 항목명 아래에 적습니다.
// Table 부품은 줄바꿈 금지가 기본이라, 항목명 칸만 줄바꿈을 허용합니다.
export function QuoteItems({ items }: { items: QuoteItemView[] }) {
  return (
    <section aria-labelledby="quote-items-title" className="space-y-2">
      <h2 id="quote-items-title" className="font-medium">
        견적 항목
      </h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>항목</TableHead>
            <TableHead className="hidden text-right sm:table-cell">
              수량
            </TableHead>
            <TableHead className="hidden text-right sm:table-cell">
              단가
            </TableHead>
            <TableHead className="text-right">금액</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="w-full wrap-anywhere whitespace-normal">
                {item.name}
                <span className="mt-1 block text-xs text-muted-foreground sm:hidden">
                  수량 {formatNumber(item.quantity)} × 단가{" "}
                  {formatCurrency(item.unitPrice)}
                </span>
              </TableCell>
              <TableCell className="hidden text-right tabular-nums sm:table-cell">
                {formatNumber(item.quantity)}
              </TableCell>
              <TableCell className="hidden text-right tabular-nums sm:table-cell">
                {formatCurrency(item.unitPrice)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCurrency(item.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

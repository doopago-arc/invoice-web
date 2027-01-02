import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <section aria-labelledby="quote-items-title">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>
            <h2 id="quote-items-title">견적 항목</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-0">항목</TableHead>
                <TableHead className="hidden pl-6 text-right sm:table-cell">
                  수량
                </TableHead>
                <TableHead className="hidden pl-6 text-right sm:table-cell">
                  단가
                </TableHead>
                <TableHead className="pr-0 pl-4 text-right sm:pl-6">
                  금액
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="w-full pl-0 wrap-anywhere whitespace-normal">
                    {item.name}
                    <span className="mt-1 block text-xs text-muted-foreground sm:hidden">
                      {/* 금액이 숫자 중간에서 끊기지 않게 묶음 단위로만 줄을 바꿉니다 */}
                      <span className="whitespace-nowrap">
                        수량 {formatNumber(item.quantity)} ×
                      </span>{" "}
                      <span className="whitespace-nowrap">
                        단가 {formatCurrency(item.unitPrice)}
                      </span>
                    </span>
                  </TableCell>
                  <TableCell className="hidden pl-6 text-right tabular-nums sm:table-cell">
                    {formatNumber(item.quantity)}
                  </TableCell>
                  <TableCell className="hidden pl-6 text-right tabular-nums sm:table-cell">
                    {formatCurrency(item.unitPrice)}
                  </TableCell>
                  <TableCell className="pr-0 pl-4 text-right tabular-nums sm:pl-6">
                    {formatCurrency(item.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}

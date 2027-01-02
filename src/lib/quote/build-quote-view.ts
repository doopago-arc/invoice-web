// 검사 → 계산 순서로 화면과 PDF에 보여줄 값을 만듭니다.
import {
  calculateItemAmount,
  calculateTotals,
  isExpired,
} from "@/lib/quote/calculate";
import type { QuoteRecord, QuoteResult } from "@/lib/quote/types";
import { validateQuote } from "@/lib/quote/validate";

// now(기준 시각)를 밖에서 받으면 자정 경계처럼 특정 시각도 시험할 수 있습니다.
export function buildQuoteView(record: QuoteRecord, now: Date): QuoteResult {
  const quote = validateQuote(record);
  if (quote === null) {
    return { status: "failed" };
  }

  const items = quote.items.map((item) => ({
    ...item,
    amount: calculateItemAmount(item.quantity, item.unitPrice),
  }));
  const totals = calculateTotals(items.map((item) => item.amount));

  // 너무 커서 정확히 계산할 수 없거나 공급가액이 음수면 금액을 보여주지 않습니다
  const amounts = [
    ...items.map((item) => item.amount),
    totals.supplyAmount,
    totals.total,
  ];
  if (!amounts.every(Number.isSafeInteger) || totals.supplyAmount < 0) {
    return { status: "failed" };
  }

  return {
    status: "ok",
    quote: {
      ...quote,
      ...totals,
      items,
      isExpired: isExpired(quote.validUntil, now),
    },
  };
}

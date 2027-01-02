// 공개해도 되는 견적서만 화면용 값으로 돌려줍니다. 웹 페이지와 PDF가 함께 씁니다.
import "server-only";

import { queryQuoteItems, retrieveQuote } from "@/lib/notion/quotes";
import { buildQuoteView } from "@/lib/quote/build-quote-view";
import type { QuoteResult } from "@/lib/quote/types";

// 순서: 소속 데이터베이스 → 휴지통·"발행" → 항목 조회 → 필수 값 검사 → 계산
export async function getPublishedQuote(id: string): Promise<QuoteResult> {
  // 다른 데이터베이스의 페이지는 retrieveQuote에서 "열람 불가"가 됩니다
  const header = await retrieveQuote(id);
  if (header.status !== "ok") {
    return header;
  }

  // 필수 값 검사보다 먼저 봅니다. 미발행 견적서의 존재가 드러나면 안 됩니다.
  if (header.isInTrash || header.quote.status !== "발행") {
    return { status: "unavailable" };
  }

  const itemsResult = await queryQuoteItems(header.quote.id);
  if (itemsResult.status !== "ok") {
    return { status: "failed" };
  }

  return buildQuoteView(
    { ...header.quote, items: itemsResult.items },
    new Date(),
  );
}

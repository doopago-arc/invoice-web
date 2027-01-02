import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Container } from "@/components/common/container";
import { QuoteSkeleton } from "@/components/sections/quote/quote-skeleton";
import { QuoteView } from "@/components/sections/quote/quote-view";
import { getPublishedQuote } from "@/lib/quote/get-published-quote";

// 탭 제목은 고정값입니다. 견적 번호를 넣으면 미발행 견적서의 존재가 드러날 수 있습니다.
export const metadata: Metadata = {
  title: "견적서",
};

export default function QuotePage({ params }: PageProps<"/quotes/[id]">) {
  return (
    <main className="flex-1 bg-muted/40 py-6 sm:py-10">
      <Container>
        {/* 주소의 id는 요청이 와야 알 수 있어서 Suspense 안에서 읽습니다 */}
        <Suspense fallback={<QuoteSkeleton />}>
          {params.then(({ id }) => (
            <QuoteContent id={id} />
          ))}
        </Suspense>
      </Container>
    </main>
  );
}

async function QuoteContent({ id }: { id: string }) {
  const result = await getPublishedQuote(id);

  // 열람 불가는 not-found.tsx, 불러오기 실패는 error.tsx가 보여줍니다
  if (result.status === "unavailable") {
    notFound();
  }
  if (result.status === "failed") {
    throw new Error("견적서를 불러오지 못했습니다.");
  }

  return <QuoteView quote={result.quote} />;
}

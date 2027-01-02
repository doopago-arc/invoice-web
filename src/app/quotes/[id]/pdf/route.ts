// 견적서 PDF를 만들어 내려줍니다. 웹 페이지와 같은 공개 조건을 다시 확인합니다.
import { getPublishedQuote } from "@/lib/quote/get-published-quote";
import { attachmentHeader, quotePdfFileName } from "@/lib/quote/pdf/file-name";
import { renderQuotePdf } from "@/lib/quote/pdf/quote-document";

// 실패 응답에는 내부 오류 내용을 넣지 않고 상태 코드만 구분합니다.
function failure(status: number) {
  return new Response(null, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/quotes/[id]/pdf">,
) {
  const { id } = await params;
  const result = await getPublishedQuote(id);

  if (result.status === "unavailable") {
    return failure(404);
  }
  if (result.status === "failed") {
    return failure(503);
  }

  try {
    const pdf = await renderQuotePdf(result.quote);
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": attachmentHeader(
          quotePdfFileName(result.quote.quoteNumber),
        ),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(
      "[pdf] 생성 실패:",
      error instanceof Error ? error.message : "알 수 없는 오류",
    );
    return failure(500);
  }
}

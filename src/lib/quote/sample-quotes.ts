// 화면을 만들 때 쓰는 가짜(더미) 견적서입니다. Task 012에서 실제 조회로 바꾸면서 삭제합니다.
// 노션에서 읽은 것과 같은 모양(QuoteRecord)으로 적고, 금액은 buildQuoteView가 계산합니다.
import { buildQuoteView } from "@/lib/quote/build-quote-view";
import type {
  QuoteItemRecord,
  QuoteRecord,
  QuoteResult,
} from "@/lib/quote/types";

export type SampleQuote = {
  result: QuoteResult;
  delayMs?: number; // 로딩 화면을 확인하기 위해 일부러 기다리는 시간
  pdfFails?: boolean; // PDF 버튼이 실패하는 상황 흉내
};

type Sample = {
  record?: QuoteRecord;
  status?: "unavailable" | "failed";
  now?: Date;
  delayMs?: number;
  pdfFails?: boolean;
};

function item(
  order: number,
  name: string,
  quantity: number,
  unitPrice: number,
): QuoteItemRecord {
  return {
    id: `item-${order}`,
    name,
    quantity,
    unitPrice,
    sortOrder: order,
    quoteId: "sample",
  };
}

// 항목 1개, 공급가액 12,345원
const basicQuote: QuoteRecord = {
  id: "sample",
  quoteNumber: "Q-2026-001",
  clientName: "(예시) 한빛상사",
  issueDate: "2026-12-20",
  validUntil: "2027-01-31",
  status: "발행",
  note: "부가세는 별도로 표시했습니다.\n작업 일정은 계약 후 협의합니다.",
  items: [item(1, "홈페이지 유지보수", 1, 12345)],
};

const expiredQuote: QuoteRecord = {
  ...basicQuote,
  id: "sample-expired",
  quoteNumber: "Q-2026-002",
  issueDate: "2026-12-01",
  validUntil: "2026-12-15",
};

const noNoteQuote: QuoteRecord = {
  ...basicQuote,
  id: "sample-no-note",
  quoteNumber: "Q-2026-003",
  note: null,
};

// 좁은 화면에서 넘치기 쉬운 값: 긴 항목명, 띄어쓰기 없는 글자, 큰 금액
const longQuote: QuoteRecord = {
  ...basicQuote,
  id: "sample-long",
  quoteNumber: "Q-2026-LONG-CONTRACT-NUMBER-000000000004",
  clientName:
    "(예시) 주식회사 대한민국글로벌디지털콘텐츠플랫폼연구개발사업단 서울특별시지점",
  note: "띄어쓰기없이아주길게이어지는비고문장도화면밖으로넘치지않고다음줄로넘어가야합니다".repeat(
    3,
  ),
  items: [
    item(
      1,
      "반응형 웹사이트 기획과 디자인, 개발, 배포, 운영 안내 문서 작성까지 포함한 통합 구축 작업",
      12,
      987654321,
    ),
    item(
      2,
      "띄어쓰기없이아주길게이어지는항목명이칸을넘치지않는지확인하기위한시험용항목",
      1,
      1000000,
    ),
    item(
      3,
      "SampleItemNameWithoutAnySpacesToCheckLineBreakingBehaviorOnNarrowScreens",
      1000,
      5000,
    ),
  ],
};

// 항목 101개: 각각 1 × 1,000원
const manyQuote: QuoteRecord = {
  ...basicQuote,
  id: "sample-many",
  quoteNumber: "Q-2026-005",
  items: Array.from({ length: 101 }, (_, index) =>
    item(index + 1, `작업 항목 ${index + 1}`, 1, 1000),
  ),
};

// 주소와 더미 데이터의 짝. 여기에 없는 주소는 열람 불가입니다.
const samples = new Map<string, Sample>([
  ["sample", { record: basicQuote }],
  ["sample-expired", { record: expiredQuote }],
  ["sample-no-note", { record: noNoteQuote }],
  ["sample-long", { record: longQuote }],
  ["sample-many", { record: manyQuote }],
  ["sample-unavailable", { status: "unavailable" }],
  ["sample-failed", { status: "failed" }],
  ["sample-loading", { record: basicQuote, delayMs: 5000 }],
  ["sample-pdf-failed", { record: basicQuote, pdfFails: true }],
]);

export function findSampleQuote(id: string): SampleQuote {
  const sample = samples.get(id);

  if (!sample?.record) {
    return { result: { status: sample?.status ?? "unavailable" } };
  }

  // 만료 판정은 요청한 시점을 기준으로 해야 하므로 여기서 계산합니다
  return {
    result: buildQuoteView(sample.record, sample.now ?? new Date()),
    delayMs: sample.delayMs,
    pdfFails: sample.pdfFails,
  };
}

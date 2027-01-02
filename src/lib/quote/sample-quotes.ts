// 화면을 만들 때 쓰는 가짜(더미) 견적서입니다. Task 012에서 실제 조회로 바꾸면서 삭제합니다.
// 계산 함수는 아직 없으므로(Task 010) 금액은 계산된 값을 직접 적습니다.
import type { QuoteItemView, QuoteResult, QuoteView } from "@/lib/quote/types";

export type SampleQuote = {
  result: QuoteResult;
  delayMs?: number; // 로딩 화면을 확인하기 위해 일부러 기다리는 시간
  pdfFails?: boolean; // PDF 버튼이 실패하는 상황 흉내
};

// 항목 1개, 공급가액 12,345원
const basicQuote: QuoteView = {
  id: "sample",
  quoteNumber: "Q-2026-001",
  clientName: "(예시) 한빛상사",
  issueDate: "2026-12-20",
  validUntil: "2027-01-31",
  note: "부가세는 별도로 표시했습니다.\n작업 일정은 계약 후 협의합니다.",
  items: [
    {
      id: "item-1",
      name: "홈페이지 유지보수",
      quantity: 1,
      unitPrice: 12345,
      amount: 12345,
    },
  ],
  supplyAmount: 12345,
  vat: 1234,
  total: 13579,
  isExpired: false,
};

const expiredQuote: QuoteView = {
  ...basicQuote,
  id: "sample-expired",
  quoteNumber: "Q-2026-002",
  issueDate: "2026-12-01",
  validUntil: "2026-12-15",
  isExpired: true,
};

const noNoteQuote: QuoteView = {
  ...basicQuote,
  id: "sample-no-note",
  quoteNumber: "Q-2026-003",
  note: null,
};

// 좁은 화면에서 넘치기 쉬운 값: 긴 항목명, 띄어쓰기 없는 글자, 큰 금액
const longQuote: QuoteView = {
  ...basicQuote,
  id: "sample-long",
  quoteNumber: "Q-2026-LONG-CONTRACT-NUMBER-000000000004",
  clientName:
    "(예시) 주식회사 대한민국글로벌디지털콘텐츠플랫폼연구개발사업단 서울특별시지점",
  note: "띄어쓰기없이아주길게이어지는비고문장도화면밖으로넘치지않고다음줄로넘어가야합니다".repeat(
    3,
  ),
  items: [
    {
      id: "item-1",
      name: "반응형 웹사이트 기획과 디자인, 개발, 배포, 운영 안내 문서 작성까지 포함한 통합 구축 작업",
      quantity: 12,
      unitPrice: 987654321,
      amount: 11851851852,
    },
    {
      id: "item-2",
      name: "띄어쓰기없이아주길게이어지는항목명이칸을넘치지않는지확인하기위한시험용항목",
      quantity: 1,
      unitPrice: 1000000,
      amount: 1000000,
    },
    {
      id: "item-3",
      name: "SampleItemNameWithoutAnySpacesToCheckLineBreakingBehaviorOnNarrowScreens",
      quantity: 1000,
      unitPrice: 5000,
      amount: 5000000,
    },
  ],
  supplyAmount: 11857851852,
  vat: 1185785185,
  total: 13043637037,
};

// 항목 101개: 각각 1 × 1,000원
const manyItems: QuoteItemView[] = Array.from({ length: 101 }, (_, index) => ({
  id: `item-${index + 1}`,
  name: `작업 항목 ${index + 1}`,
  quantity: 1,
  unitPrice: 1000,
  amount: 1000,
}));

const manyQuote: QuoteView = {
  ...basicQuote,
  id: "sample-many",
  quoteNumber: "Q-2026-005",
  items: manyItems,
  supplyAmount: 101000,
  vat: 10100,
  total: 111100,
};

// 주소와 더미 데이터의 짝. 여기에 없는 주소는 열람 불가입니다.
const sampleQuotes = new Map<string, SampleQuote>([
  ["sample", { result: { status: "ok", quote: basicQuote } }],
  ["sample-expired", { result: { status: "ok", quote: expiredQuote } }],
  ["sample-no-note", { result: { status: "ok", quote: noNoteQuote } }],
  ["sample-long", { result: { status: "ok", quote: longQuote } }],
  ["sample-many", { result: { status: "ok", quote: manyQuote } }],
  ["sample-unavailable", { result: { status: "unavailable" } }],
  ["sample-failed", { result: { status: "failed" } }],
  [
    "sample-loading",
    { result: { status: "ok", quote: basicQuote }, delayMs: 5000 },
  ],
  [
    "sample-pdf-failed",
    { result: { status: "ok", quote: basicQuote }, pdfFails: true },
  ],
]);

export function findSampleQuote(id: string): SampleQuote {
  return sampleQuotes.get(id) ?? { result: { status: "unavailable" } };
}

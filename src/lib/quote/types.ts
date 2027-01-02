// 견적서 데이터의 모양을 정의합니다. 기준은 docs/PRD.md의 데이터 모델입니다.

// 노션 "상태" 선택 속성의 값
export type QuoteStatus = "작성 중" | "발행";

// ── 1. 노션에서 읽은 값 ─────────────────────────────
// 아직 검사하기 전이라 비어 있을 수 있습니다.
// 빈 값은 null로 적어 숫자 0과 구분합니다.

export type QuoteItemRecord = {
  id: string;
  name: string | null; // 항목명
  quantity: number | null; // 수량
  unitPrice: number | null; // 단가(원)
  sortOrder: number | null; // 표시 순서
  quoteId: string | null; // "견적서" 관계
};

export type QuoteRecord = {
  id: string; // 노션 페이지 ID
  quoteNumber: string | null; // 견적 번호
  clientName: string | null; // 클라이언트명
  issueDate: string | null; // 발행일 ("2026-12-01" 형식)
  validUntil: string | null; // 유효기간 ("2026-12-31" 형식)
  status: QuoteStatus | null; // 상태
  note: string | null; // 비고
  // "견적 항목" 관계의 값은 최대 25개만 담기므로, 항목을 따로 조회해 채웁니다.
  items: QuoteItemRecord[];
};

// ── 2. 화면과 PDF에 보여줄 값 ───────────────────────
// 필수 값 검사와 금액 계산을 마친 결과라서 필수 값은 비어 있지 않습니다.

export type QuoteItemView = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  amount: number; // 수량 × 단가
};

export type QuoteView = {
  id: string;
  quoteNumber: string;
  clientName: string;
  issueDate: string;
  validUntil: string;
  note: string | null; // 선택 입력
  items: QuoteItemView[]; // 표시 순서대로 정렬된 목록
  supplyAmount: number; // 공급가액
  vat: number; // 부가세
  total: number; // 합계
  isExpired: boolean; // 기간 만료 여부
};

// ── 3. 조회 결과 ────────────────────────────────────
// unavailable(열람 불가)에는 이유를 담지 않습니다.
// 없는 견적서인지 미발행인지가 화면에 드러나면 안 되기 때문입니다.
export type QuoteResult =
  | { status: "ok"; quote: QuoteView }
  | { status: "unavailable" }
  | { status: "failed" };

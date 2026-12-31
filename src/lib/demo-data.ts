// 화면 확인용 예시 데이터입니다. 실제 서비스에서는 DB나 API 결과로 바꾸세요.
export const stats = [
  { label: "방문자", value: 12480, kind: "number" },
  { label: "신규 가입", value: 342, kind: "number" },
  { label: "주문", value: 128, kind: "number" },
  { label: "매출", value: 8450000, kind: "currency" },
] as const;

export const activities = [
  { id: 1, name: "김하늘", action: "주문 접수", amount: 58000, date: "2026-12-28" },
  { id: 2, name: "이도윤", action: "회원 가입", amount: 0, date: "2026-12-27" },
  { id: 3, name: "박서연", action: "주문 접수", amount: 124000, date: "2026-12-26" },
  { id: 4, name: "최민준", action: "환불 요청", amount: 32000, date: "2026-12-24" },
];

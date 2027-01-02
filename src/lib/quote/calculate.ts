// 금액과 만료 여부를 계산합니다. 웹과 PDF가 이 결과를 함께 씁니다.

const VAT_DIVISOR = 10; // 부가세 10% = 공급가액 ÷ 10

// 항목 금액 = 수량 × 단가. 원 미만은 버립니다(음수는 0에 가까운 쪽).
export function calculateItemAmount(quantity: number, unitPrice: number) {
  const product = quantity * unitPrice;

  // 컴퓨터의 소수 계산은 1.15 × 100이 114.999…가 되는 식의 오차가 있어,
  // 버리기 전에 유효 숫자 15자리에서 한 번 정리합니다.
  const cleaned = Number.isInteger(product)
    ? product
    : Number(product.toPrecision(15));

  // "|| 0"은 -0(마이너스 0)이 화면에 "-₩0"으로 나오지 않게 합니다
  return Math.trunc(cleaned) || 0;
}

// 항목 금액들로 공급가액, 부가세, 합계를 구합니다.
export function calculateTotals(amounts: number[]) {
  const supplyAmount = amounts.reduce((sum, amount) => sum + amount, 0);
  // × 0.1 대신 ÷ 10을 써서 소수 오차를 피합니다
  const vat = Math.trunc(supplyAmount / VAT_DIVISOR);

  return { supplyAmount, vat, total: supplyAmount + vat };
}

// 서버가 어느 나라에 있든 한국 날짜로 비교합니다. 유효기간 당일까지는 유효합니다.
export function isExpired(validUntil: string, now: Date) {
  // "en-CA" 형식은 "2026-12-31"처럼 나와서 글자끼리 바로 비교할 수 있습니다
  const todayInKorea = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  return todayInKorea > validUntil;
}

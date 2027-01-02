// 노션에서 읽은 값에 필수 값이 모두 있는지 검사합니다.
import { isValid, parseISO } from "date-fns";

import type { QuoteItemRecord, QuoteRecord } from "@/lib/quote/types";

// 검사를 통과한 값의 타입입니다. 필수 값에서 null이 사라집니다.
export type ValidQuoteItem = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

export type ValidQuote = {
  id: string;
  quoteNumber: string;
  clientName: string;
  issueDate: string;
  validUntil: string;
  note: string | null;
  items: ValidQuoteItem[];
};

// 공백만 있는 글자도 빈 값으로 봅니다
function hasText(value: string | null): value is string {
  return value !== null && value.trim() !== "";
}

// "2026-02-30"처럼 없는 날짜는 거릅니다
function isDate(value: string | null): value is string {
  return (
    value !== null &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    isValid(parseISO(value))
  );
}

function validateItem(item: QuoteItemRecord): ValidQuoteItem | null {
  const { id, name, quantity, unitPrice } = item;

  // 수량은 0보다 큰 수(소수 가능), 단가는 원 단위 정수(0과 음수 가능)
  // 0은 빈 값이 아니므로 null과 직접 비교합니다
  if (!hasText(name)) return null;
  if (quantity === null || !Number.isFinite(quantity) || quantity <= 0) {
    return null;
  }
  if (unitPrice === null || !Number.isSafeInteger(unitPrice)) return null;

  return { id, name, quantity, unitPrice };
}

// 하나라도 부족하면 null을 돌려줍니다.
// 어떤 값이 비었는지는 화면에 드러나지 않도록 알려주지 않습니다.
export function validateQuote(record: QuoteRecord): ValidQuote | null {
  const { id, quoteNumber, clientName, issueDate, validUntil, note } = record;

  if (!hasText(quoteNumber) || !hasText(clientName)) return null;
  if (!isDate(issueDate) || !isDate(validUntil)) return null;
  if (record.items.length === 0) return null;

  const items: ValidQuoteItem[] = [];
  for (const itemRecord of record.items) {
    const item = validateItem(itemRecord);
    if (item === null) return null;
    items.push(item);
  }

  return {
    id,
    quoteNumber,
    clientName,
    issueDate,
    validUntil,
    note: hasText(note) ? note : null,
    items,
  };
}

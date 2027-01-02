import { format, parseISO } from "date-fns";
import { ko } from "date-fns/locale";

// "2026-12-01" 형태의 문자열을 "2026년 12월 1일 (화)"처럼 바꿉니다.
export function formatDate(isoDate: string) {
  return format(parseISO(isoDate), "yyyy년 M월 d일 (EEE)", { locale: ko });
}

// 숫자에 천 단위 쉼표를 붙입니다.
export function formatNumber(value: number) {
  return new Intl.NumberFormat("ko-KR").format(value);
}

// 원화로 표시합니다.
export function formatCurrency(value: number) {
  return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(value);
}

import type { Locale } from "@/types/i18n";

export function formatNumber(value: number, locale: Locale, digits = 2) {
  return new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits
  }).format(value);
}

export function formatCurrency(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US", {
    style: "currency",
    currency: locale === "ko" ? "KRW" : "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function safeNumber(input: string) {
  const value = Number(input);
  return Number.isFinite(value) ? value : null;
}

export function safePositive(input: string) {
  const value = safeNumber(input);
  return value !== null && value >= 0 ? value : null;
}

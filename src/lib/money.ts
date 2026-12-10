/**
 * Pure money math for Ghuri. All rates are SAMPLE rates for the demo —
 * nothing here is a live FX feed. Every function is unit-tested.
 */

export type CurrencyCode = "BDT" | "USD" | "EUR" | "GBP" | "JPY";

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  symbol: string;
  /** 1 unit of this currency = rateToBdt taka (sample rate, not live FX). */
  rateToBdt: number;
  decimals: number;
}

export const SAMPLE_RATES: Record<CurrencyCode, CurrencyInfo> = {
  BDT: { code: "BDT", name: "Taka", symbol: "৳", rateToBdt: 1, decimals: 0 },
  USD: { code: "USD", name: "US dollar", symbol: "$", rateToBdt: 122.5, decimals: 2 },
  EUR: { code: "EUR", name: "Euro", symbol: "€", rateToBdt: 133.15, decimals: 2 },
  GBP: { code: "GBP", name: "Pound", symbol: "£", rateToBdt: 155.2, decimals: 2 },
  JPY: { code: "JPY", name: "Yen", symbol: "¥", rateToBdt: 0.81, decimals: 0 },
};

/** Balance shown in the Currency section, stored in taka. */
export const BASE_BALANCE_BDT = 1824050;

/** Convert an amount from one currency to another at the sample rates. */
export function convert(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  const bdt = amount * SAMPLE_RATES[from].rateToBdt;
  const out = bdt / SAMPLE_RATES[to].rateToBdt;
  const decimals = SAMPLE_RATES[to].decimals;
  const factor = 10 ** decimals;
  return Math.round(out * factor) / factor;
}

/** Format an amount with its symbol and en-US grouping, e.g. ৳1,824,050. */
export function formatMoney(value: number, code: CurrencyCode, decimals?: number): string {
  const info = SAMPLE_RATES[code];
  const d = decimals ?? info.decimals;
  return `${info.symbol}${value.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  })}`;
}

/** Demo invoice tax slice: 28% of every landed payment goes to the tax pot. */
export const INVOICE_TAX_RATE = 0.28;

/** Convert a landed USD amount into taka at the sample rate. */
export function usdToBdt(usd: number): number {
  return Math.round(usd * SAMPLE_RATES.USD.rateToBdt);
}

// --- Tax pot ---

export const TAX_INCOME_MIN = 100000;
export const TAX_INCOME_MAX = 1500000;

/** Suggested tax rate rises from 18% to 32% across the income slider. */
export function taxRateFor(incomeBdt: number): number {
  const clamped = Math.min(TAX_INCOME_MAX, Math.max(TAX_INCOME_MIN, incomeBdt));
  return 0.18 + ((clamped - TAX_INCOME_MIN) / (TAX_INCOME_MAX - TAX_INCOME_MIN)) * 0.14;
}

/** Monthly taka set aside, rounded to the nearest ৳100. */
export function taxAside(incomeBdt: number): number {
  return Math.round((incomeBdt * taxRateFor(incomeBdt)) / 100) * 100;
}

/** Liquid fill fraction (0..1) for the pot jar. */
export function taxFill(aside: number): number {
  const maxAside = TAX_INCOME_MAX * taxRateFor(TAX_INCOME_MAX);
  return 0.12 + 0.68 * (aside / maxAside);
}

// --- Pricing ---

export interface PlanPrice {
  monthly: number;
  yearly: number;
}

/** Monthly price shown for a plan, in taka. Yearly is the per-month price on the yearly plan. */
export function planPrice(plan: PlanPrice, yearly: boolean): number {
  return yearly ? plan.yearly : plan.monthly;
}

/** "billed ৳X a year" line for a paid plan on yearly billing. */
export function yearlyBilled(plan: PlanPrice): number {
  return plan.yearly * 12;
}

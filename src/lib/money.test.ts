import { describe, expect, it } from "vitest";
import {
  BASE_BALANCE_BDT,
  convert,
  formatMoney,
  planPrice,
  taxAside,
  taxFill,
  taxRateFor,
  usdToBdt,
  yearlyBilled,
  TAX_INCOME_MAX,
  TAX_INCOME_MIN,
} from "./money";

describe("currency conversion (sample rates)", () => {
  it("converts USD to BDT at the sample rate", () => {
    expect(convert(100, "USD", "BDT")).toBe(12250);
    expect(convert(2608.7, "USD", "BDT")).toBe(319566);
  });

  it("converts BDT to USD and back", () => {
    expect(convert(BASE_BALANCE_BDT, "BDT", "USD")).toBeCloseTo(14890.2, 1);
    expect(convert(14890.2, "USD", "BDT")).toBeCloseTo(BASE_BALANCE_BDT, 0);
  });

  it("converts between two foreign currencies via taka", () => {
    // €2,400 at the sample rate lands as $2,608.65
    expect(convert(2400, "EUR", "USD")).toBeCloseTo(2608.65, 2);
    // ¥240,000 lands as $1,586.94
    expect(convert(240000, "JPY", "USD")).toBeCloseTo(1586.94, 2);
  });

  it("rounds JPY to whole yen", () => {
    expect(convert(100, "USD", "JPY")).toBe(15123);
  });

  it("usdToBdt rounds to whole taka", () => {
    expect(usdToBdt(1850)).toBe(226625);
    expect(usdToBdt(1586.94)).toBe(194400);
  });
});

describe("formatMoney", () => {
  it("formats taka with the ৳ symbol and no decimals", () => {
    expect(formatMoney(1824050, "BDT")).toBe("৳1,824,050");
    expect(formatMoney(319566, "BDT")).toBe("৳319,566");
  });

  it("formats dollars with two decimals", () => {
    expect(formatMoney(2608.7, "USD")).toBe("$2,608.70");
    expect(formatMoney(1850, "USD")).toBe("$1,850.00");
  });

  it("formats yen with no decimals", () => {
    expect(formatMoney(240000, "JPY")).toBe("¥240,000");
  });

  it("formats euros", () => {
    expect(formatMoney(2400, "EUR")).toBe("€2,400.00");
  });
});

describe("tax-pot math", () => {
  it("suggests 18% at the bottom of the slider and 32% at the top", () => {
    expect(taxRateFor(TAX_INCOME_MIN)).toBeCloseTo(0.18, 10);
    expect(taxRateFor(TAX_INCOME_MAX)).toBeCloseTo(0.32, 10);
  });

  it("clamps income outside the slider range", () => {
    expect(taxRateFor(0)).toBeCloseTo(0.18, 10);
    expect(taxRateFor(99999999)).toBeCloseTo(0.32, 10);
  });

  it("sets aside a rounded amount at the default income", () => {
    // ৳750,000 at 24.5% = ৳183,750 -> rounded to ৳183,800
    expect(taxAside(750000)).toBe(183800);
  });

  it("sets aside 18% at minimum income", () => {
    expect(taxAside(TAX_INCOME_MIN)).toBe(18000);
  });

  it("fills the jar between 12% and 80%", () => {
    expect(taxFill(taxAside(TAX_INCOME_MIN))).toBeGreaterThan(0.1);
    expect(taxFill(taxAside(TAX_INCOME_MAX))).toBeLessThanOrEqual(0.81);
    expect(taxFill(taxAside(750000))).toBeGreaterThan(taxFill(taxAside(TAX_INCOME_MIN)));
  });
});

describe("pricing switch", () => {
  const uraan = { monthly: 899, yearly: 749 };
  const akash = { monthly: 1899, yearly: 1599 };

  it("shows the monthly price on monthly billing", () => {
    expect(planPrice(uraan, false)).toBe(899);
    expect(planPrice(akash, false)).toBe(1899);
  });

  it("shows the lower per-month price on yearly billing", () => {
    expect(planPrice(uraan, true)).toBe(749);
    expect(planPrice(akash, true)).toBe(1599);
  });

  it("computes the yearly billed total", () => {
    expect(yearlyBilled(uraan)).toBe(8988);
    expect(yearlyBilled(akash)).toBe(19188);
  });

  it("keeps the free plan free on both billings", () => {
    const breeze = { monthly: 0, yearly: 0 };
    expect(planPrice(breeze, false)).toBe(0);
    expect(planPrice(breeze, true)).toBe(0);
    expect(yearlyBilled(breeze)).toBe(0);
  });
});

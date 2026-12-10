import type { CurrencyCode, CurrencyInfo } from "@/lib/money";
import { SAMPLE_RATES } from "@/lib/money";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const SPRING_POP = { type: "spring", stiffness: 420, damping: 18, mass: 0.7 } as const;

export const COLORS = {
  paper: "#FFF6E9",
  ink: "#1B1713",
  mango: "#FFC531",
  mangoDeep: "#E8A90C",
  leaf: "#2E9E5B",
  leafSoft: "#DDF3E4",
  lilac: "#C6B0FF",
  lilacSoft: "#ECE3FF",
  pink: "#FF9CC5",
  pinkSoft: "#FFE0EE",
  sky: "#7DD3FC",
  skySoft: "#DDF2FE",
};

export const NAV_LINKS = [
  { href: "#gh-invoice", label: "Invoices" },
  { href: "#gh-currency", label: "Currencies" },
  { href: "#gh-tax", label: "Tax pot" },
  { href: "#gh-pricing", label: "Pricing" },
];

/** Balance is stored in taka; the switcher converts it at the sample rates. */
export const CURRENCIES: CurrencyInfo[] = [
  SAMPLE_RATES.BDT,
  SAMPLE_RATES.USD,
  SAMPLE_RATES.EUR,
  SAMPLE_RATES.GBP,
  SAMPLE_RATES.JPY,
];

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  BDT: "৳",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

export interface InvoiceClient {
  id: string;
  name: string;
  city: string;
  amount: number;
  code: CurrencyCode;
  item: string;
  tint: string;
}

/** Sample invoice clients. Amounts are in the client's own currency. */
export const INVOICE_CLIENTS: InvoiceClient[] = [
  { id: "lumen", name: "Lumen Studio", city: "Berlin", amount: 2400, code: "EUR", item: "Website redesign, 5 pages", tint: "var(--color-lilac)" },
  { id: "pebble", name: "Pebble Works", city: "Austin", amount: 1850, code: "USD", item: "Landing page illustrations", tint: "var(--color-leaf)" },
  { id: "sakura", name: "Sakura Lab", city: "Osaka", amount: 240000, code: "JPY", item: "App icon set, 24 icons", tint: "var(--color-pink)" },
];

/** Starting balance for the invoice demo, in taka. */
export const INVOICE_START_BALANCE_BDT = 1524000;

export const PHONE_STEPS = [
  {
    id: "home",
    kicker: "01 / Home",
    title: "Every client, one balance.",
    body: "Payments from Berlin, Austin and Osaka land in one place. Ghuri shows what is yours, what is for tax and what is still on its way.",
  },
  {
    id: "invoice",
    kicker: "02 / Invoices",
    title: "Invoices in 20 seconds.",
    body: "Pick a client, type an amount, hit send. Ghuri nudges late payers politely, so you never have to write “just following up” again.",
  },
  {
    id: "tax",
    kicker: "03 / Tax pot",
    title: "Taxes, set aside on autopilot.",
    body: "A slice of every payment drops into your tax pot the second it lands. In June you just pay — no panic spreadsheet.",
  },
  {
    id: "card",
    kicker: "04 / Card",
    title: "A card that keeps up.",
    body: "Spend in any currency at the sample rate. Freeze it, split it, or spin up a virtual card for that one sketchy font website.",
  },
] as const;

export type PhoneScreenId = (typeof PHONE_STEPS)[number]["id"];

/** Sample quotes — demo copy written for this page, not real testimonials. */
export const STICKERS = [
  {
    quote: "I invoiced a client in Tokyo from a rickshaw in Dhanmondi and got paid before I reached home.",
    name: "Tanvir Hasan",
    role: "UI designer, Dhaka",
    color: "#FFFFFF",
    shape: "rect",
    rotate: -6,
    pos: { left: "3%", top: "6%" },
  },
  {
    quote: "The tax pot is the first money habit that ever stuck. June used to scare me.",
    name: "Nusrat Jahan",
    role: "Motion designer, Dhaka",
    color: COLORS.lilac,
    shape: "circle",
    rotate: 8,
    pos: { left: "34%", top: "0%" },
  },
  {
    quote: "Clients pay faster. I think the invoices are just too cheerful to ignore.",
    name: "Rafiul Islam",
    role: "iOS developer, Chattogram",
    color: COLORS.leaf,
    shape: "rect",
    rotate: 4,
    pos: { left: "67%", top: "8%" },
  },
  {
    quote: "Switched from two banks and a spreadsheet. Now it is one app and zero dread.",
    name: "Mitu Rahman",
    role: "Illustrator, Dhaka",
    color: COLORS.pink,
    shape: "rect",
    rotate: -3,
    pos: { left: "10%", top: "52%" },
  },
  {
    quote: "Holding dollars and taka at once saved me about ৳1,90,000 last year.",
    name: "Sakib Chowdhury",
    role: "Brand strategist, Dhaka",
    color: COLORS.paper,
    shape: "rect",
    rotate: 7,
    pos: { left: "44%", top: "50%" },
  },
  {
    quote: "I froze my card mid-panic, found it in my jacket, unfroze it. Ten seconds.",
    name: "Anika Sultana",
    role: "Photographer, Sylhet",
    color: COLORS.mango,
    shape: "circle",
    rotate: -9,
    pos: { left: "74%", top: "50%" },
  },
] as const;

/** Sample pricing for the demo — no real charges. */
export const PLANS = [
  {
    name: "Breeze",
    monthly: 0,
    yearly: 0,
    pitch: "For your first few clients.",
    features: ["Hold 5 currencies", "5 invoices a month", "Tax pot", "Virtual card"],
    cta: "Start free",
    tone: "paper",
  },
  {
    name: "Uraan",
    monthly: 899,
    yearly: 749,
    pitch: "For a busy, booked-up year.",
    features: ["Hold 12 currencies", "Unlimited invoices", "Auto late-payment nudges", "Metal holo card", "1.5% back on software"],
    cta: "Try Uraan free",
    tone: "mango",
  },
  {
    name: "Akash",
    monthly: 1899,
    yearly: 1599,
    pitch: "For studios with a few humans.",
    features: ["Everything in Uraan", "Up to 5 team cards", "Accountant access", "Quarterly tax estimates"],
    cta: "Go Akash",
    tone: "lilac",
  },
] as const;

export const FAQS = [
  {
    q: "Is Ghuri a real bank?",
    a: "No. Ghuri is a demo concept — a design and engineering showcase, not a financial product. No real money moves here, and every figure on this page is sample data.",
  },
  {
    q: "How would a client pay me?",
    a: "In the demo flow, card and bank payments land in your balance by the next business day, converted at the sample rate shown. Ghuri-to-Ghuri payments land instantly, even at 3 am on a Sunday.",
  },
  {
    q: "How does the tax pot decide how much to keep?",
    a: "You tell Ghuri roughly what you earn. It suggests a percentage, sets it aside from every payment and adjusts as your year changes. You can always change it or move money back.",
  },
  {
    q: "What does it cost to convert currencies?",
    a: "You get the sample rate plus a flat 0.4% fee, shown before you confirm. No markup hidden in the rate, ever.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Downgrade to Breeze or close your account from settings in two taps. In a real product, your money would go wherever you want, free.",
  },
];

// Small deterministic RNG so SSR and client render the same decorative layout.
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

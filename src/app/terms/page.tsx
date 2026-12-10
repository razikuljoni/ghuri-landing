import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Ghuri",
  description: "Ghuri terms: this is a demo concept, not a financial product. Nothing on this page is an offer of financial services.",
};

export default function Terms() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-28 sm:px-8">
      <p className="text-sm font-extrabold tracking-[0.14em] uppercase opacity-60">Ghuri · Demo concept</p>
      <h1 className="font-display mt-4 text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9]">Terms</h1>

      <div className="mt-8 flex flex-col gap-6 text-lg leading-relaxed font-medium">
        <p>
          Ghuri is a demo concept — a design and engineering showcase built to demonstrate a landing page. It is not a
          bank, not a financial product, and nothing on this site is an offer of financial services.
        </p>
        <h2 className="font-display text-2xl">No real money</h2>
        <p>
          No real money moves here. You cannot open an account, send or receive money, or buy anything on this site.
          The “Open a free account” and plan buttons are part of the demo and lead nowhere that takes payment.
        </p>
        <h2 className="font-display text-2xl">Sample data</h2>
        <p>
          All figures are sample data: balances, exchange rates, invoice amounts, tax calculations and prices. Rates
          are labelled “Sample rates — not live FX”. Quotes are labelled “Sample quotes — demo copy, not real
          testimonials”. Do not rely on any number on this site for a financial decision.
        </p>
        <h2 className="font-display text-2xl">Content</h2>
        <p>
          The design, copy and code on this site are the author’s own work, created for a portfolio. The layout is
          inspired by an open-source Astro template (MIT) — see the README for the credit. Do not reuse the Ghuri name or
          branding as if it were a real product.
        </p>
        <h2 className="font-display text-2xl">Changes</h2>
        <p>
          Because this is a demo, the site may change or disappear at any time without notice. If Ghuri ever became a
          real product, these terms would be replaced with real ones before anyone could sign up.
        </p>
      </div>

      <Link href="/" className="gh-btn mt-10 inline-block rounded-full bg-ink px-6 py-3.5 font-extrabold text-paper">
        Back home
      </Link>
    </main>
  );
}

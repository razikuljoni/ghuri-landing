import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Ghuri",
  description: "Ghuri privacy note: this demo landing page collects no personal data, sets no cookies, and runs no analytics.",
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-28 sm:px-8">
      <p className="text-sm font-extrabold tracking-[0.14em] uppercase opacity-60">Ghuri · Demo concept</p>
      <h1 className="font-display mt-4 text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9]">Privacy</h1>

      <div className="mt-8 flex flex-col gap-6 text-lg leading-relaxed font-medium">
        <p>
          Ghuri is a demo concept — a design and engineering showcase, not a real financial product. This page collects
          no personal data from you.
        </p>
        <h2 className="font-display text-2xl">What this site does not do</h2>
        <ul className="list-disc pl-6">
          <li>It sets no cookies and runs no analytics or tracking scripts.</li>
          <li>It has no accounts, no sign-up, and no forms that send your data anywhere.</li>
          <li>It loads no third-party fonts or scripts at runtime — fonts are self-hosted at build time.</li>
        </ul>
        <h2 className="font-display text-2xl">What the demo does</h2>
        <p>
          Everything on the page is client-side and stays in your browser: the invoice demo, the currency switcher,
          the tax-pot slider and the phone tour. Nothing you click or type leaves your device. If a future version of
          Ghuri ever became a real product, this page would be replaced with a real privacy policy before any data was
          collected.
        </p>
        <h2 className="font-display text-2xl">Figures on this site</h2>
        <p>
          Every amount, rate and quote on this site is sample data written for the demo. Rates are labelled “Sample
          rates — not live FX”. Quotes are labelled “Sample quotes — demo copy, not real testimonials”.
        </p>
      </div>

      <Link href="/" className="gh-btn mt-10 inline-block rounded-full bg-ink px-6 py-3.5 font-extrabold text-paper">
        Back home
      </Link>
    </main>
  );
}

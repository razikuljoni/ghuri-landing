"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BASE_BALANCE_BDT, convert, formatMoney, SAMPLE_RATES, type CurrencyCode } from "@/lib/money";
import { CURRENCIES, CURRENCY_SYMBOLS, EASE_OUT } from "./data";
import { Reveal, RollingNumber, SectionKicker } from "./ui";

const FLOATERS = [
  { code: "USD", left: "6%", top: "18%", size: 84, rotate: -12, dur: 4.2 },
  { code: "EUR", left: "86%", top: "14%", size: 72, rotate: 10, dur: 5 },
  { code: "GBP", left: "10%", top: "70%", size: 64, rotate: 8, dur: 4.6 },
  { code: "JPY", left: "84%", top: "66%", size: 90, rotate: -8, dur: 5.4 },
] as const;

export function Currency() {
  const [code, setCode] = useState<CurrencyCode>("BDT");
  const touched = useRef(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();

  const pick = (next: CurrencyCode) => {
    touched.current = true;
    setCode(next);
  };

  // Cycles currencies while in view until the visitor picks one.
  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const id = window.setInterval(() => {
      if (touched.current) return;
      setCode((c) => CURRENCIES[(CURRENCIES.findIndex((x) => x.code === c) + 1) % CURRENCIES.length].code);
    }, 2400);
    return () => window.clearInterval(id);
  }, [inView, reduced]);

  const balance = convert(BASE_BALANCE_BDT, "BDT", code);

  return (
    <section id="gh-currency" ref={ref} className="relative overflow-hidden bg-lilac px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      {FLOATERS.map((f, i) => {
        const c = CURRENCIES.find((x) => x.code === f.code)!;
        return (
          <motion.button
            key={f.code}
            type="button"
            aria-label={`Show balance in ${c.name}`}
            onClick={() => pick(f.code as CurrencyCode)}
            className="absolute z-10 hidden lg:block"
            style={{ left: f.left, top: f.top }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.12, rotate: 0 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 14, delay: 0.2 + i * 0.1 }}
          >
            <span
              className="gh-bob gh-sticker grid place-items-center rounded-full font-black"
              style={{
                width: f.size,
                height: f.size,
                fontSize: f.size * 0.36,
                background: c.code === "USD" ? "var(--color-leaf-soft)" : c.code === "EUR" ? "var(--color-lilac-soft)" : c.code === "GBP" ? "var(--color-pink-soft)" : "var(--color-sky-soft)",
                ["--dur" as string]: `${f.dur}s`,
                ["--tilt" as string]: `${f.rotate}deg`,
              }}
            >
              {CURRENCY_SYMBOLS[f.code as CurrencyCode]}
            </span>
          </motion.button>
        );
      })}

      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <SectionKicker>Currencies</SectionKicker>
          <h2 className="font-display mx-auto mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] leading-[0.9]">
            Dollars in.
            <br />
            Taka out. Swapped in a blink.
          </h2>
        </Reveal>

        <div className="gh-sticker relative mx-auto mt-12 max-w-4xl rounded-[36px] bg-paper px-5 py-10 sm:px-10 sm:py-14">
          <p className="text-sm font-extrabold tracking-[0.14em] uppercase opacity-60">Your balance</p>
          <p className="font-display mt-3 text-[clamp(2.7rem,9.5vw,7.4rem)] leading-none whitespace-nowrap" aria-live="polite">
            <RollingNumber value={formatMoney(balance, code)} />
          </p>

          <div className="mt-8 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-[22px] border-[2.5px] border-ink bg-lilac-soft p-1.5" role="radiogroup" aria-label="Currency">
            {CURRENCIES.map((c) => {
              const active = c.code === code;
              return (
                <button
                  key={c.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => pick(c.code)}
                  className="relative rounded-2xl px-4 py-2.5 text-base font-extrabold sm:px-5"
                >
                  {active && (
                    <motion.span
                      layoutId="gh-currency-pill"
                      className="absolute inset-0 rounded-2xl border-2 border-ink"
                      style={{ background: c.code === "BDT" ? "var(--color-mango)" : c.code === "USD" ? "var(--color-leaf)" : c.code === "EUR" ? "var(--color-lilac)" : c.code === "GBP" ? "var(--color-pink)" : "var(--color-sky)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    />
                  )}
                  <span className="relative">{c.code}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 h-12 overflow-hidden text-base font-bold sm:h-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={code}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 0.75 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                {code === "BDT"
                  ? "Your home currency. No conversion needed — this is where the money lives."
                  : `1 ${code} = ${formatMoney(SAMPLE_RATES[code].rateToBdt, "BDT", 2)} · sample rate — not live FX`}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mt-2 text-sm font-bold opacity-80">Sample rates — not live FX</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
          {[
            ["1 day", "Card and bank payments land by the next business day."],
            ["0.4%", "Flat conversion fee. The rate is shown before you swap."],
            ["5", "Currencies you can hold side by side, no swap needed."],
          ].map(([big, small], i) => (
            <Reveal key={big} delay={i * 0.08}>
              <div className="gh-sticker-sm h-full rounded-[24px] bg-lilac-soft px-5 py-5 transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg]">
                <p className="font-display text-4xl leading-none">{big}</p>
                <p className="mt-2 font-semibold opacity-80">{small}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

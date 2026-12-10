"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { EASE_OUT } from "./data";

/** Pulls its child toward the cursor and springs back on leave. Mouse only. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 17, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 280, damping: 17, mass: 0.5 });

  return (
    <motion.div
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = "", y = 36 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Slaps an element in like a sticker: overshoots in scale and settles on its tilt. */
export function StickerIn({
  children,
  rotate = 0,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  rotate?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.4, rotate: rotate - 18 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 380, damping: 16, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Odometer text: every digit is a 0-9 column that rolls to its value.
 * Columns are keyed from the right so units stay aligned when the length changes.
 */
export function RollingNumber({ value, className = "" }: { value: string; className?: string }) {
  const chars = value.split("");
  return (
    <span className={`inline-flex items-start leading-none tabular-nums ${className}`} aria-label={value} role="text">
      {chars.map((ch, i) => {
        const fromRight = chars.length - i;
        if (!/\d/.test(ch)) {
          return (
            <span key={`s${fromRight}`} aria-hidden="true" className="inline-block h-[1em] leading-none whitespace-pre">
              {ch}
            </span>
          );
        }
        const d = Number(ch);
        return (
          // The invisible digit sizes the column, so narrow digits like 1 do not leave a gap.
          <span key={`d${fromRight}`} aria-hidden="true" className="relative inline-block h-[1em] leading-none [overflow-x:visible] [overflow-y:clip]">
            <span className="invisible">{ch}</span>
            <span
              className="gh-digit absolute inset-x-[-0.3em] top-0 flex flex-col text-center"
              style={{ transform: `translate3d(0, ${-d * 10}%, 0)`, transitionDelay: `${(fromRight % 8) * 35}ms` }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Redrawn kite-diamond mark in Ghuri colours. */
export function GhuriMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 2 L35 17 L20 38 L5 17 Z" fill="var(--color-mango)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M20 2 L20 38 M5 17 L35 17" stroke="var(--color-ink)" strokeWidth="2" />
      <path d="M20 2 L35 17 L20 17 Z" fill="var(--color-lilac)" />
      <path d="M5 17 L20 17 L20 38 Z" fill="var(--color-leaf)" />
      <path d="M20 2 L35 17 L20 38 L5 17 Z" fill="none" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Flying kite with a bow tail; the tail flutters via CSS so it keeps moving while idle. */
export function FlyingKite({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" className={className} aria-hidden="true">
      <path d="M60 4 L104 50 L60 112 L16 50 Z" fill="var(--color-mango)" stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M60 4 L104 50 L60 50 Z" fill="var(--color-lilac)" />
      <path d="M16 50 L60 50 L60 112 Z" fill="var(--color-leaf)" />
      <path d="M60 4 L104 50 L60 112 L16 50 Z M60 4 V112 M16 50 H104" fill="none" stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M60 112 C 52 128, 70 138, 60 152 S 66 166, 58 170" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
      <path d="M52 126 L60 131 L52 136 Z M68 126 L60 131 L68 136 Z" fill="var(--color-sky)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 150 L58 154 L50 158 Z M66 150 L58 154 L66 158 Z" fill="var(--color-pink)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function SectionKicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`gh-sticker-sm inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-sm font-bold ${className}`}>
      <GhuriMark className="h-4 w-4" />
      {children}
    </span>
  );
}

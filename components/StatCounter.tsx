"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import { isPlaceholder, type Stat } from "@/content/site";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const ACCENT_CHARS = new Set(["+", "x", "#"]);

/** Splits "2,000+" into prefix "", number 2000, suffix "+". "#1" keeps "#" as its prefix. */
function parse(value: string) {
  const m = value.match(/^(#?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  const decimals = num.split(".")[1]?.length ?? 0;
  return { prefix, suffix, target: parseFloat(num.replace(/,/g, "")), decimals, num };
}

function Affix({ text }: { text: string }) {
  if (!text) return null;
  return <span className={ACCENT_CHARS.has(text.trim()) ? "text-accent" : undefined}>{text}</span>;
}

export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const parsed = useMemo(
    () => (isPlaceholder(stat.value) ? null : parse(stat.value)),
    [stat.value],
  );
  // Text values such as "#1" fade in; numeric values count up.
  const counts = !!parsed && parsed.prefix !== "#";

  // Before it is seen, a counting value rests at 0. Server HTML keeps the real value.
  useEffect(() => {
    if (!counts || reduce || !numRef.current) return;
    const rect = numRef.current.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.6) numRef.current.textContent = "0";
  }, [counts, reduce]);

  useEffect(() => {
    if (!inView || !counts || reduce || !parsed || !numRef.current) return;
    const el = numRef.current;
    const fmt = (v: number) =>
      v.toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      });
    const controls = animate(0, parsed.target, {
      duration: 1.2,
      ease: easeOutExpo,
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    return () => controls.stop();
  }, [inView, counts, reduce, parsed]);

  return (
    <div ref={ref} className="flex h-full flex-col bg-bg p-5 lg:p-8">
      {parsed ? (
        <motion.p
          className="text-stat text-text"
          initial={counts || reduce ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <Affix text={parsed.prefix} />
          <span ref={numRef}>{parsed.num}</span>
          <Affix text={parsed.suffix} />
        </motion.p>
      ) : (
        <p className="text-stat text-faint">[ ]</p>
      )}
      <p className="text-small mt-4 max-w-[16rem] text-muted sm:text-[16px] sm:leading-[26px]">
        {stat.label}
      </p>
      <p className="text-meta mt-auto pt-6 text-faint">{stat.source}</p>
    </div>
  );
}

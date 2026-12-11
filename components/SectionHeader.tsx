"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeader({
  eyebrow,
  title,
  titleId,
  className = "",
}: {
  eyebrow: string;
  title: string;
  titleId: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease }}
    >
      <p className="text-meta text-muted">{eyebrow}</p>
      <h2 id={titleId} className="text-display-l mt-4 text-text">
        {title}
      </h2>
    </motion.div>
  );
}

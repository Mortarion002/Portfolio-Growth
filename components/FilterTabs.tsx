"use client";

import { motion } from "motion/react";
import type { Filter } from "@/content/site";

type Tab = { id: "all" | Filter; label: string; count: number };

export function FilterTabs({
  tabs,
  active,
  onChange,
  label,
}: {
  tabs: Tab[];
  active: Tab["id"];
  onChange: (id: Tab["id"]) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-1 flex gap-1 overflow-x-auto border-b border-border px-1"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tab.id)}
            className={`text-meta relative shrink-0 px-3 py-3 transition-colors ${
              isActive ? "text-text" : "text-muted hover:text-text"
            }`}
          >
            {tab.label} ({tab.count})
            {isActive && (
              <motion.span
                layoutId="filter-underline"
                aria-hidden
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute inset-x-3 -bottom-px h-0.5 bg-accent"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

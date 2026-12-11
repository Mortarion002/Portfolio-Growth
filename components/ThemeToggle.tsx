"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { site } from "@/content/site";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={site.nav.themeLabel}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border text-muted transition-colors hover:text-text"
    >
      {/* Both icons render; CSS picks one, so there is no hydration flash. */}
      <Sun aria-hidden className="hidden size-4 dark:block" />
      <Moon aria-hidden className="size-4 dark:hidden" />
    </button>
  );
}

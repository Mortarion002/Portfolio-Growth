"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { StatusPill } from "./StatusPill";
import { ThemeToggle } from "./ThemeToggle";

const ids = site.nav.links.map((l) => l.href.slice(1));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // Border and blur appear after 8px of scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mark the link for the section in view; sections without a link (hero, cases...) clear it.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = sections.find((s) => visible.has(s.id))?.id;
        setActive(current && ids.includes(current) ? current : null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile sheet: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(sheet.current?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const els = focusables();
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const button = menuButton.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-bg/80 backdrop-blur-md transition-[border-color,backdrop-filter] duration-200 ${
        scrolled ? "border-border" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="text-meta sr-only z-50 rounded-[8px] bg-accent px-3 py-2 text-on-accent focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        {site.nav.skip}
      </a>
      <div className="page-x flex h-14 items-center justify-between gap-4 lg:h-16">
        <a
          href="#top"
          aria-label={site.nav.homeLabel}
          className="font-serif text-[28px] leading-none text-text"
        >
          {site.nav.mark}
        </a>

        <nav aria-label={site.nav.menuLabel} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.nav.links.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`text-meta inline-flex items-center gap-2 transition-colors hover:text-text ${
                      isActive ? "text-text" : "text-muted"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`size-1 rounded-full bg-accent transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <StatusPill />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-[8px] border border-border px-4 text-[14px] font-medium text-text transition-colors hover:bg-surface-hover"
          >
            {site.nav.resume}
          </a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="text-meta inline-flex h-9 items-center rounded-[8px] border border-border px-3 text-text"
          >
            {site.nav.menu}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={sheet}
          role="dialog"
          aria-modal="true"
          aria-label={site.nav.menuLabel}
          className="fixed inset-0 z-50 flex h-dvh flex-col bg-bg lg:hidden"
        >
          <div className="page-x flex h-14 items-center justify-between">
            <span className="font-serif text-[28px] leading-none text-text">{site.nav.mark}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-meta inline-flex h-9 items-center rounded-[8px] border border-border px-3 text-text"
            >
              {site.nav.close}
            </button>
          </div>
          <nav aria-label={site.nav.menuLabel} className="page-x flex-1 pt-10">
            <ul className="flex flex-col gap-4">
              {site.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-display-l text-text hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-display-l text-text hover:text-accent"
                >
                  {site.nav.resume}
                </a>
              </li>
            </ul>
          </nav>
          <div className="page-x pb-8">
            <StatusPill />
          </div>
        </div>
      )}
    </header>
  );
}

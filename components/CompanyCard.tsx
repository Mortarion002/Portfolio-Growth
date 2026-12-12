"use client";

import type { Company } from "@/content/site";
import { site } from "@/content/site";

export const OPEN_ROLE_EVENT = "open-role";

/** 32px (or given size) logo drawn in currentColor; falls back to the initial in a rounded square. */
export function CompanyLogo({
  company,
  size = 32,
  className = "",
}: {
  company: Company;
  size?: number;
  className?: string;
}) {
  if (!company.logo) {
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, fontSize: size * 0.62 }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[8px] bg-surface-hover font-serif leading-none text-text ${className}`}
      >
        {company.name.charAt(0)}
      </span>
    );
  }
  return (
    <span
      aria-hidden
      style={{
        width: size * (company.logoAspect ?? 1),
        height: size,
        maskImage: `url(${company.logo})`,
        WebkitMaskImage: `url(${company.logo})`,
      }}
      className={`logo-mask inline-block shrink-0 ${className}`}
    />
  );
}

export function CompanyCard({ company }: { company: Company }) {
  const open = () =>
    window.dispatchEvent(new CustomEvent(OPEN_ROLE_EVENT, { detail: company.id }));

  return (
    <div
      className="group relative flex h-full min-h-[120px] flex-col rounded-[12px] border border-border bg-surface p-5 transition-colors duration-150 hover:border-accent/40"
      style={company.brandColor ? ({ "--brand": company.brandColor } as React.CSSProperties) : undefined}
    >
      <CompanyLogo
        company={company}
        className={`text-text transition-colors duration-150 ${
          company.brandColor ? "group-hover:text-[var(--brand)]" : "group-hover:text-accent"
        }`}
      />
      <p className="text-h3 mt-4 text-text">{company.name}</p>
      <p className="text-small mt-1 text-muted">{company.line}</p>
      <button
        type="button"
        onClick={open}
        className="text-meta mt-auto self-start pt-4 text-accent after:absolute after:inset-0 after:rounded-[12px] after:content-['']"
      >
        {site.companies.viewRole}
      </button>
    </div>
  );
}

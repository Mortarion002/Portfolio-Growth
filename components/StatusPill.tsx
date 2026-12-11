import { site } from "@/content/site";

export function StatusPill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`text-meta inline-flex h-8 items-center gap-2 rounded-full border border-border px-3 text-muted ${className}`}
    >
      <span aria-hidden className="size-2 rounded-full bg-live" />
      {site.nav.status}
    </span>
  );
}

import { site, type Status } from "@/content/site";

const tone: Record<Status, string> = {
  live: "text-live border-live/40 bg-live/10",
  active: "text-live border-live/40 bg-live/10",
  code: "text-muted border-muted/40 bg-muted/10",
  demo: "text-warn border-warn/40 bg-warn/10",
  takehome: "text-info border-info/40 bg-info/10",
  private: "text-info border-info/40 bg-info/10",
  archive: "text-faint border-faint/40 bg-faint/10",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex h-[22px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] ${tone[status]}`}
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full bg-current ${status === "live" ? "anim-pulse" : ""}`}
      />
      {site.projects.statusLabels[status]}
    </span>
  );
}

import { site } from "@/content/site";

// Decoration: a static log styled like a console. It does not claim to be live data.
export function SignalFeed() {
  const { title, year, lines } = site.feed;
  const hiddenOnMobile = lines.length - 3; // mobile shows the latest 3 lines
  return (
    <div className="rounded-[12px] border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-meta text-muted">{title}</p>
        <p className="text-meta flex items-center gap-2 text-muted">
          <span aria-hidden className="anim-pulse size-2 rounded-full bg-live" />
          {year}
        </p>
      </div>
      <ul className="mt-4 space-y-2.5 font-mono text-[13px] leading-5">
        {lines.map((line, i) => (
          <li
            key={line.time + line.tag}
            className={`anim-slide grid grid-cols-[2.75rem_1fr] gap-x-2 ${
              i < hiddenOnMobile ? "hidden sm:grid" : ""
            }`}
            style={{ animationDelay: `${400 + i * 140}ms` }}
          >
            <span className="text-faint">{line.time}</span>
            <span>
              <span className="text-accent">{line.tag}</span>{" "}
              <span className="text-text">{line.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

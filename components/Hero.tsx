import { isPlaceholder, site } from "@/content/site";
import { SignalFeed } from "./SignalFeed";

const button =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[8px] px-5 text-[15px] font-medium transition-colors";

export function Hero() {
  const { eyebrow, headline, subline, primary, secondary } = site.hero;
  const emailMissing = isPlaceholder(site.email);

  return (
    <section id="top" aria-labelledby="hero-title" className="dot-grid relative">
      <div className="page-x page-grid min-h-[88vh] content-end gap-y-8 pb-16 pt-16 lg:pb-24">
        <div className="col-span-full lg:col-span-7 lg:row-start-1 lg:self-end">
          <p className="text-meta text-muted">{eyebrow}</p>
          <h1 id="hero-title" className="text-display-xl mt-6 text-text">
            {headline.map((line, i) => (
              <span
                key={i}
                className="anim-rise block"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {line.map((seg, j) =>
                  seg.em ? (
                    <em key={j} className="italic text-accent">
                      {seg.text}
                    </em>
                  ) : (
                    <span key={j}>{seg.text}</span>
                  ),
                )}
              </span>
            ))}
          </h1>
        </div>

        <div className="col-span-full lg:col-span-6 lg:row-start-2">
          <p className="text-body-l max-w-[38rem] text-muted">{subline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={primary.href} className={`${button} bg-accent text-on-accent hover:opacity-90`}>
              {primary.label}
            </a>
            {emailMissing ? (
              <span
                aria-disabled="true"
                className={`${button} border border-border text-text`}
              >
                {secondary.label}
                <span className="font-mono text-[12px] text-faint">{site.email}</span>
              </span>
            ) : (
              <a
                href={secondary.href}
                className={`${button} border border-border text-text hover:bg-surface-hover`}
              >
                {secondary.label}
              </a>
            )}
          </div>
        </div>

        <div className="col-span-full lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end">
          <SignalFeed />
        </div>
      </div>
    </section>
  );
}

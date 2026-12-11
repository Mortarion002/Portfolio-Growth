import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

export function InkRiftCard() {
  const { eyebrow, name, line, stats, asOf, link } = site.about.inkrift;
  return (
    <article className="rounded-[12px] border border-border bg-surface p-6">
      <p className="text-meta text-faint">{eyebrow}</p>
      <h3 className="text-h3 mt-3 text-text">{name}</h3>
      <p className="text-small mt-2 text-muted">{line}</p>
      <dl className="mt-6 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-small text-muted">{s.label}</dt>
            <dd className="font-serif text-[32px] leading-9 tracking-[-0.02em] text-text">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-meta mt-5 text-faint">{asOf}</p>
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group text-meta mt-6 inline-flex items-center gap-1.5 text-accent"
      >
        {link.label}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </article>
  );
}

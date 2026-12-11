import { isPlaceholder, site, type CaseNote } from "@/content/site";

export function CaseCard({ note }: { note: CaseNote }) {
  const { labels } = site.cases;
  const blocks = [
    { label: labels.problem, text: note.problem },
    { label: labels.action, text: note.action },
    { label: labels.result, text: note.result },
  ];
  const statMissing = isPlaceholder(note.stat.value);
  return (
    <article className="flex h-full flex-col rounded-[12px] border border-border bg-surface p-7">
      <p className="text-meta text-faint">{note.eyebrow}</p>
      <h3 className="text-h3 mt-3 line-clamp-2 text-text">{note.title}</h3>
      <dl className="mt-6 space-y-5">
        {blocks.map((b) => (
          <div key={b.label}>
            <dt className="text-meta text-accent">{b.label}</dt>
            <dd
              className={`text-small mt-1.5 ${
                isPlaceholder(b.text) ? "text-faint" : "text-muted"
              }`}
            >
              {b.text}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-8">
        <p
          className={`font-serif text-[40px] leading-[44px] tracking-[-0.02em] ${
            statMissing ? "text-faint" : "text-text"
          }`}
        >
          {note.stat.value}
        </p>
        <p className="text-small mt-1 text-muted">{note.stat.label}</p>
      </div>
    </article>
  );
}

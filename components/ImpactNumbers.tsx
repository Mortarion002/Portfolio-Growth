import { site } from "@/content/site";
import { SectionHeader } from "./SectionHeader";
import { StatCounter } from "./StatCounter";

export function ImpactNumbers() {
  const { eyebrow, title, intro, stats } = site.impact;
  const shown = stats.filter((s) => !s.hidden);
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="section-y">
      <div className="page-x">
        <div className="page-grid">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            titleId="numbers-title"
            className="col-span-full lg:col-span-8"
          />
          <p className="text-body col-span-full mt-4 max-w-[36rem] text-muted lg:col-span-6">
            {intro}
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden bg-border lg:grid-cols-4">
          {shown.map((stat) => (
            <li key={stat.value + stat.label}>
              <StatCounter stat={stat} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

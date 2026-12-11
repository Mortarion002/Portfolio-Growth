import { site } from "@/content/site";
import { CaseCard } from "./CaseCard";
import { SectionHeader } from "./SectionHeader";

export function CaseNotes() {
  const { eyebrow, title, items } = site.cases;
  return (
    <section id="cases" aria-labelledby="cases-title" className="section-y">
      <div className="page-x">
        <SectionHeader eyebrow={eyebrow} title={title} titleId="cases-title" />
        <ul className="page-grid mt-12 gap-y-4 lg:gap-y-6">
          {items.map((note) => (
            <li key={note.title} className="col-span-full lg:col-span-4">
              <CaseCard note={note} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

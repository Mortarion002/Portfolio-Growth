import { site } from "@/content/site";
import { Chip } from "./Chip";
import { SectionHeader } from "./SectionHeader";

export function Toolkit() {
  const { eyebrow, title, groups } = site.toolkit;
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="section-y">
      <div className="page-x">
        <SectionHeader eyebrow={eyebrow} title={title} titleId="toolkit-title" />
        <div className="page-grid mt-12 gap-y-10">
          {groups.map((group) => (
            <div key={group.title} className="col-span-full lg:col-span-4">
              <h3 className="text-meta text-muted">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li key={tool}>
                    <Chip>{tool}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

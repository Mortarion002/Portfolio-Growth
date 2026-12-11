import { site } from "@/content/site";
import { InkRiftCard } from "./InkRiftCard";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { eyebrow, title, paragraphs } = site.about;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="page-x">
        <SectionHeader eyebrow={eyebrow} title={title} titleId="about-title" />
        <div className="page-grid mt-12 gap-y-10">
          <div className="col-span-full space-y-5 lg:col-span-7">
            {paragraphs.map((p) => (
              <p key={p} className="text-body-l text-text">
                {p}
              </p>
            ))}
          </div>
          <div className="col-span-full sm:col-span-6 lg:col-span-4 lg:col-start-9">
            <InkRiftCard />
          </div>
        </div>
      </div>
    </section>
  );
}

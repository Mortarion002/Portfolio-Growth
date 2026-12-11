import { site } from "@/content/site";
import { CompanyCard } from "./CompanyCard";

export function CompanyStrip() {
  return (
    <section id="companies" aria-label={site.experience.title} className="pt-6">
      <ul className="page-x grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {site.companies.items.map((company) => (
          <li key={company.id} className="flex">
            <div className="w-full">
              <CompanyCard company={company} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { About } from "@/components/About";
import { CaseNotes } from "@/components/CaseNotes";
import { CompanyStrip } from "@/components/CompanyStrip";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ImpactNumbers } from "@/components/ImpactNumbers";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Toolkit } from "@/components/Toolkit";
import { isPlaceholder, site } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  sameAs: [site.github, site.linkedin, site.x, site.youtube].filter((u) => !isPlaceholder(u)),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <CompanyStrip />
        <ImpactNumbers />
        <Experience />
        <CaseNotes />
        <Projects />
        <Toolkit />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

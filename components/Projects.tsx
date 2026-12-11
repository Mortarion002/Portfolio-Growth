"use client";

import { motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { site, type Filter } from "@/content/site";
import { FilterTabs } from "./FilterTabs";
import { ProjectRow } from "./ProjectRow";
import { SectionHeader } from "./SectionHeader";

type FilterId = "all" | Filter;
const { eyebrow, title, filters, items, featuredCount, showAll, showFewer, filterLabel } =
  site.projects;
const validIds = new Set<string>(filters.map((f) => f.id));
const URL_EVENT = "projects-filter";

// The active filter lives in the URL (?f=gtm#projects), so a filtered view can be shared.
function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(URL_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(URL_EVENT, cb);
  };
}
function readFilter(): FilterId {
  const f = new URLSearchParams(window.location.search).get("f");
  return f && validIds.has(f) ? (f as FilterId) : "all";
}
function writeFilter(id: FilterId) {
  const url = new URL(window.location.href);
  if (id === "all") url.searchParams.delete("f");
  else url.searchParams.set("f", id);
  url.hash = "projects";
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(URL_EVENT));
}

export function Projects() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as FilterId);
  const [expanded, setExpanded] = useState(false);

  const tabs = filters.map((f) => ({
    ...f,
    count: f.id === "all" ? items.length : items.filter((p) => p.filter === f.id).length,
  }));
  const matching = items.filter((p) => filter === "all" || p.filter === filter);
  // Featured projects lead, in the order listed.
  const ordered = [...matching.filter((p) => p.featured), ...matching.filter((p) => !p.featured)];
  const canExpand = ordered.length > featuredCount;
  const visible = expanded || !canExpand ? ordered : ordered.slice(0, featuredCount);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="page-x">
        <SectionHeader eyebrow={eyebrow} title={title} titleId="projects-title" />
        <div className="mt-10">
          <FilterTabs tabs={tabs} active={filter} onChange={writeFilter} label={filterLabel} />
        </div>
        <motion.ul
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12 }}
        >
          {visible.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </motion.ul>
        {canExpand && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="text-meta mt-8 inline-flex h-11 items-center rounded-[8px] border border-border px-5 text-text transition-colors hover:bg-surface-hover"
          >
            {expanded ? showFewer : showAll(ordered.length)}
          </button>
        )}
      </div>
    </section>
  );
}

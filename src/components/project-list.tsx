"use client";

import { Badge } from "@/components/ui/badge";
import type { Project, ProjectCategory, ProjectStatus } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

type Filter = "all" | ProjectCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "automation", label: "AI automation" },
  { value: "web", label: "Web builds" },
];

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Active: "border-sky-500/30 bg-sky-500/10 text-sky-400",
  Shipped: "border-border bg-secondary text-secondary-foreground",
  Older: "border-border bg-transparent text-muted-foreground",
};

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Filter projects" className="flex gap-1">
        {FILTERS.map((f) => {
          const count =
            f.value === "all"
              ? projects.length
              : projects.filter((p) => p.category === f.value).length;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-md border px-3 py-1 text-xs transition-colors",
                filter === f.value
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
              <span className="ml-1.5 tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-border border-y">
        {visible.map((project) => (
          <li key={project.title} className="py-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-sm">{project.title}</h3>
              <span
                className={cn(
                  "rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                  STATUS_STYLES[project.status]
                )}
              >
                {project.status}
              </span>
              <span className="ml-auto text-xs tabular-nums text-muted-foreground">
                {project.year}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground text-pretty">
              {project.description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="px-1.5 py-0 text-[10px] font-normal"
                >
                  {tech}
                </Badge>
              ))}
              <span className="ml-auto flex gap-1">
                {project.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Badge className="flex gap-1.5 px-2 py-0.5 text-[10px]">
                      {link.icon}
                      {link.type}
                    </Badge>
                  </Link>
                ))}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

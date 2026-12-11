import { ArrowUpRight } from "lucide-react";
import { isPlaceholder, type Project } from "@/content/site";
import { Chip } from "./Chip";
import { StatusBadge } from "./StatusBadge";

export function ProjectRow({ project }: { project: Project }) {
  const linked = !isPlaceholder(project.href);

  const inner = (
    <>
      <span className="flex items-center gap-3 lg:col-span-3">
        <span
          className={`min-w-0 flex-1 font-medium text-text transition-colors duration-150 ${
            linked ? "group-hover:text-accent" : ""
          }`}
        >
          {project.name}
        </span>
        {/* Mobile and tablet: badge stays on line 1, right. */}
        <span className="flex items-center gap-2 lg:hidden">
          <StatusBadge status={project.status} />
          {linked && <Arrow />}
        </span>
      </span>
      <span className="text-small mt-1 text-muted lg:col-span-5 lg:mt-0">{project.line}</span>
      <span className="hidden gap-1.5 lg:col-span-2 lg:flex lg:flex-wrap">
        {project.stack.slice(0, 2).map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </span>
      <span className="hidden items-center justify-between gap-2 lg:col-span-2 lg:flex">
        <span className="text-meta text-faint">{project.year}</span>
        <span className="flex items-center gap-2">
          <StatusBadge status={project.status} />
          <span className="w-4">{linked && <Arrow />}</span>
        </span>
      </span>
    </>
  );

  const layout =
    "flex flex-col py-4 lg:grid lg:min-h-16 lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:py-3";

  return (
    <li className="border-b border-border">
      {linked ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group ${layout}`}
        >
          {inner}
        </a>
      ) : (
        <div className={layout}>{inner}</div>
      )}
    </li>
  );
}

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden
      className="size-4 text-muted transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
    />
  );
}

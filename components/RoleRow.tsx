"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Company, Role } from "@/content/site";
import { Chip } from "./Chip";
import { CompanyLogo } from "./CompanyCard";

export function RoleRow({
  role,
  company,
  open,
  onToggle,
}: {
  role: Role;
  company: Company;
  open: boolean;
  onToggle: () => void;
}) {
  const buttonId = `role-${role.companyId}-button`;
  const regionId = `role-${role.companyId}-region`;
  const companyName = company.fullName ?? company.name;

  return (
    <li
      id={`role-${role.companyId}`}
      className={`border-b border-border transition-colors ${open ? "bg-surface" : ""}`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={regionId}
          onClick={onToggle}
          className="grid w-full grid-cols-[40px_1fr_auto] items-center gap-x-4 px-4 py-4 text-left transition-colors hover:bg-surface-hover lg:min-h-[88px] lg:grid-cols-12 lg:gap-x-6 lg:py-0"
        >
          <CompanyLogo company={company} size={40} square className="text-text" />
          <span className="min-w-0 lg:col-span-5">
            <span className="text-h3 block text-text">{role.title}</span>
            <span className="text-small block text-muted">
              {companyName}
              <span className="lg:hidden"> · {role.dates}</span>
            </span>
          </span>
          <span className="hidden flex-wrap gap-1.5 lg:col-span-3 lg:flex">
            {role.tags.slice(0, 3).map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </span>
          <span className="text-meta hidden text-right text-muted lg:col-span-2 lg:block">
            {role.dates}
          </span>
          <span className="flex justify-end lg:col-span-1">
            <Plus
              aria-hidden
              className={`size-5 text-muted transition-transform duration-[240ms] ease-out ${
                open ? "rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={regionId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-[40px_1fr] gap-x-4 px-4 pb-8 pt-2 lg:grid-cols-12 lg:gap-x-6">
              <div className="col-start-2 lg:col-span-9">
                <p className="text-meta text-faint">
                  {role.dates} · {role.location}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
                  {role.tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
                <p className="text-body-l mt-4 text-text">{role.summary}</p>
                <ul className="mt-5 space-y-3">
                  {role.bullets.map((bullet, i) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.24, delay: 0.04 * i }}
                      className="text-body flex gap-3 text-muted"
                    >
                      <span aria-hidden className="mt-[10px] size-1.5 shrink-0 bg-accent" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {role.tools.map((tool) => (
                    <Chip key={tool}>{tool}</Chip>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

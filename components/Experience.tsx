"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { OPEN_ROLE_EVENT } from "./CompanyCard";
import { RoleRow } from "./RoleRow";
import { SectionHeader } from "./SectionHeader";

const { eyebrow, title, roles } = site.experience;
const companies = new Map(site.companies.items.map((c) => [c.id, c]));

export function Experience() {
  // First row starts expanded; several rows can be open.
  const [open, setOpen] = useState<Set<string>>(() => new Set([roles[0].companyId]));
  const reduce = useReducedMotion();

  // "View role" on a company card opens that row, then scrolls to it once it has rendered.
  const [pending, setPending] = useState<{ id: string } | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setOpen((prev) => new Set(prev).add(id));
      setPending({ id });
    };
    window.addEventListener(OPEN_ROLE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ROLE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const { id } = pending;
    document.getElementById(`role-${id}-button`)?.focus({ preventScroll: true });
    // Motion measures the opening row's height on the next frame and restores the scroll
    // position it saw then, so the scroll starts one frame after that measurement.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const target = document.getElementById(`role-${id}`);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [pending, reduce]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="page-x">
        <SectionHeader eyebrow={eyebrow} title={title} titleId="work-title" />
        <ul className="mt-12 border-t border-border">
          {roles.map((role) => {
            const company = companies.get(role.companyId);
            if (!company) return null;
            return (
              <RoleRow
                key={role.companyId}
                role={role}
                company={company}
                open={open.has(role.companyId)}
                onToggle={() => toggle(role.companyId)}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
}

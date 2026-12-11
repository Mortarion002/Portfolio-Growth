import { site } from "@/content/site";
import { LocalTime } from "./LocalTime";

export function Footer() {
  const { left, city, zone, timeZone } = site.footer;
  return (
    <footer className="border-t border-border">
      <div className="page-x flex flex-col gap-2 py-6 font-mono text-[12px] leading-4 text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>{left}</p>
        <p>
          {city} · <LocalTime timeZone={timeZone} /> {zone}
        </p>
      </div>
    </footer>
  );
}

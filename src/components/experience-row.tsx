import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

interface Props {
  company: string;
  title: string;
  logoUrl?: string;
  href?: string;
  period: string;
  highlights?: readonly string[];
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ExperienceRow({
  company,
  title,
  logoUrl,
  href,
  period,
  highlights,
}: Props) {
  const companyLabel = href ? (
    <Link href={href} target="_blank" className="hover:underline">
      {company}
    </Link>
  ) : (
    company
  );

  return (
    <div className="flex gap-4">
      <Avatar className="size-10 flex-none border bg-muted">
        {logoUrl ? (
          <AvatarImage src={logoUrl} alt={company} className="object-contain" />
        ) : null}
        <AvatarFallback className="text-xs font-semibold">
          {initials(company)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-semibold text-sm">{title}</h3>
          <span className="text-xs tabular-nums text-muted-foreground">
            {period}
          </span>
        </div>
        <div className="text-sm text-muted-foreground">{companyLabel}</div>
        {highlights && highlights.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted-foreground marker:text-muted-foreground/50">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

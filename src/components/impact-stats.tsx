interface Stat {
  value: string;
  label: string;
  context: string;
}

export function ImpactStats({ stats }: { stats: readonly Stat[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border">
      {stats.map((stat) => (
        <li key={stat.label} className="bg-background p-4">
          <p className="text-3xl font-bold tracking-tighter tabular-nums">
            {stat.value}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          <p className="mt-2 text-xs text-muted-foreground/70">
            {stat.context}
          </p>
        </li>
      ))}
    </ul>
  );
}

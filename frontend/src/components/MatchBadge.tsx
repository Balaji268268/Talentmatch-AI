import { cn } from "@/lib/utils";

export function MatchBadge({ score }: { score: number }) {
  const color = score >= 90
    ? "bg-success/10 text-success"
    : score >= 80
      ? "bg-primary/10 text-primary"
      : score >= 70
        ? "bg-warning/10 text-warning"
        : "bg-muted text-muted-foreground";

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums", color)}>
      {score}% match
    </span>
  );
}

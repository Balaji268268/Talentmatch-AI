import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Paused: "bg-warning/10 text-warning",
  Closed: "bg-muted text-muted-foreground",
  New: "bg-info/10 text-info",
  Screening: "bg-primary/10 text-primary",
  Interview: "bg-warning/10 text-warning",
  Offer: "bg-success/10 text-success",
  Hired: "bg-success/10 text-success",
  Rejected: "bg-destructive/10 text-destructive",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
      statusStyles[status] ?? "bg-muted text-muted-foreground"
    )}>
      {status}
    </span>
  );
}

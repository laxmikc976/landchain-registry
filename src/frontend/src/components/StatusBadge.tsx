import { cn } from "@/lib/utils";

type StatusValue = string;

interface StatusBadgeProps {
  status: StatusValue;
  className?: string;
}

const statusConfig: Record<string, { label: string; classes: string }> = {
  Active: {
    label: "Active",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  },
  Pending: {
    label: "Pending",
    classes: "bg-amber-100 text-amber-700 border border-amber-200",
  },
  Transferred: {
    label: "Transferred",
    classes: "bg-primary/10 text-primary border border-primary/20",
  },
  Disputed: {
    label: "Disputed",
    classes: "bg-destructive/10 text-destructive border border-destructive/20",
  },
  Confirmed: {
    label: "Confirmed",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  },
  Rejected: {
    label: "Rejected",
    classes: "bg-destructive/10 text-destructive border border-destructive/20",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: status,
    classes: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide",
        config.classes,
        className,
      )}
      data-ocid="status_badge"
    >
      {config.label}
    </span>
  );
}

import { MapPin, Pizza } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import type { MenuStatus, OrderStatus } from "@/lib/types";

export function VendorPageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-accent/80 via-card to-secondary/60 p-6 shadow-sm sm:flex-row sm:items-end sm:p-8">
      <span aria-hidden="true" className="pointer-events-none absolute -top-16 -right-10 size-48 animate-spin-slow rounded-full border-2 border-dashed border-primary/25" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
      {action && <div className="relative">{action}</div>}
    </div>
  );
}

export function VendorStatusBadge({
  status,
}: {
  status: MenuStatus | OrderStatus;
}) {
  const styles: Record<string, string> = {
    approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
    accepted: "border-emerald-200 bg-emerald-50 text-emerald-700",
    pending: "border-amber-200 bg-amber-50 text-amber-800",
    rejected: "border-red-200 bg-red-50 text-red-700",
    cancelled: "border-stone-200 bg-stone-100 text-stone-600",
    inactive: "border-stone-200 bg-stone-100 text-stone-600",
  };

  return (
    <Badge variant="outline" className={`capitalize ${styles[status]}`}>
      <span className="mr-1.5 size-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  );
}

export function MenuArtwork({ index = 0 }: { index?: number }) {
  const colors = [
    "from-orange-100 to-rose-100 text-primary",
    "from-emerald-100 to-lime-100 text-emerald-800",
    "from-amber-100 to-orange-100 text-amber-800",
    "from-red-100 to-orange-100 text-red-800",
    "from-stone-100 to-amber-100 text-stone-700",
  ];

  return (
    <div
      className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${colors[index % colors.length]}`}
      aria-hidden="true"
    >
      <Pizza className="size-5" />
    </div>
  );
}

export { formatPrice } from "@/lib/format";

export function LocationText({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <MapPin className="size-3 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}

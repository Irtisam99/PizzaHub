import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

const tones = {
  red: "bg-primary/10 text-primary",
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-800",
  brown: "bg-secondary text-secondary-foreground",
};

export default function StatCard({
  icon,
  label,
  value,
  caption,
  tone = "red",
}: {
  icon: ReactNode;
  label: string;
  value: number | string;
  caption?: string;
  tone?: keyof typeof tones;
}) {
  return (
    <Card className="group animate-page-in border-border/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight capitalize">{value}</p>
          </div>
          <span className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tones[tone]}`}>{icon}</span>
        </div>
        {caption && <p className="mt-3 text-xs text-muted-foreground">{caption}</p>}
      </CardContent>
    </Card>
  );
}

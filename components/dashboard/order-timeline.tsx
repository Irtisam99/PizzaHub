import { Check, X } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function OrderTimeline({ order }: { order: Order }) {
  const responded = order.status !== "pending";
  const failed = order.status === "rejected" || order.status === "cancelled";
  const steps = [
    { title: "Order placed", detail: formatDate(order.createdAt), done: true, failed: false },
    {
      title: responded ? `Order ${order.status}` : "Waiting for the restaurant",
      detail: order.respondedAt ? formatDate(order.respondedAt) : "Pending",
      done: responded,
      failed,
    },
    { title: "Delivery date", detail: formatDate(order.deliveryDate), done: false, failed: false },
  ];
  // A rejected or cancelled order never reaches delivery.
  const visible = failed ? steps.slice(0, 2) : steps;

  return (
    <ol aria-label="Order status timeline">
      {visible.map((step, index) => (
        <li key={step.title} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span className={`flex size-6 items-center justify-center rounded-full border ${step.failed ? "border-destructive bg-destructive text-white" : step.done ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
              {step.failed ? <X className="size-3.5" aria-hidden="true" /> : step.done ? <Check className="size-3.5" aria-hidden="true" /> : null}
            </span>
            {index < visible.length - 1 && <span className="min-h-6 w-px flex-1 bg-border" />}
          </div>
          <div className="pb-4">
            <p className="text-sm font-medium capitalize">{step.title}</p>
            <p className="text-xs text-muted-foreground">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

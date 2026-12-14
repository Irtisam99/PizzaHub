import type { Metadata } from "next";
import Link from "next/link";
import { CircleX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment Cancelled | PizzaHub" };

export default async function PaymentCancelPage() {
  await requireUser("/payment/cancel");

  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <CircleX className="mx-auto size-14 text-muted-foreground" aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Payment cancelled</h1>
      <p className="mt-3 leading-7 text-muted-foreground">You were not charged. Your plan is unchanged.</p>
      <Link href="/dashboard/vendor/subscription" className={buttonVariants({ size: "lg", className: "mt-8" })}>
        Back to subscription
      </Link>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { PageLoader } from "@/components/shared/states";
import { buttonVariants } from "@/components/ui/button";
import { api, errorMessage } from "@/lib/api";

/** Asks the server to confirm the payment with Stripe before showing success. */
export default function ConfirmPayment({ sessionId }: { sessionId: string }) {
  const [result, setResult] = useState<{ ok: boolean; message: string }>();

  useEffect(() => {
    api<{ activated: boolean }>("/api/subscription/verify", { method: "POST", body: { sessionId } }).then(
      ({ activated }) =>
        setResult(
          activated
            ? { ok: true, message: "Your Premium subscription is active." }
            : { ok: false, message: "Stripe has not confirmed this payment yet." },
        ),
      (error) => setResult({ ok: false, message: errorMessage(error) }),
    );
  }, [sessionId]);

  if (!result) return <PageLoader label="Confirming your payment with Stripe..." />;
  const Icon = result.ok ? CircleCheck : TriangleAlert;

  return (
    <div role="status">
      <Icon className={`mx-auto size-14 ${result.ok ? "text-emerald-600" : "text-destructive"}`} aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        {result.ok ? "Payment successful" : "Payment not confirmed"}
      </h1>
      <p className="mt-3 leading-7 text-muted-foreground">{result.message}</p>
      <Link href="/dashboard/vendor/subscription" className={buttonVariants({ size: "lg", className: "mt-8" })}>
        View subscription
      </Link>
    </div>
  );
}

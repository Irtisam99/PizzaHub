import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import ConfirmPayment from "./confirm-payment";

export const metadata: Metadata = { title: "Payment Success | PizzaHub" };

export default async function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  const { session_id: sessionId } = await searchParams;
  if (typeof sessionId !== "string") redirect("/dashboard");
  await requireUser(`/payment/success?session_id=${encodeURIComponent(sessionId)}`);

  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <ConfirmPayment sessionId={sessionId} />
    </main>
  );
}

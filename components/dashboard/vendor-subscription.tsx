"use client";

import {
  ArrowRight,
  Check,
  Crown,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { Spinner } from "@/components/ui/spinner";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import type { Subscription, VendorStats } from "@/lib/types";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

const freeFeatures = [
  "Up to 3 active menu items",
  "Vendor dashboard overview",
  "Customer order management",
];

const premiumFeatures = [
  "Unlimited active menu items",
  "Premium vendor badge",
  "Featured menu placement",
  "All Free plan features",
];

export default function VendorSubscription() {
  const { data: plan, error, loading, reload } = useApi<Subscription>("/api/subscription");
  const stats = useApi<VendorStats>("/api/stats/vendor");
  const [busy, setBusy] = useState(false);

  async function startUpgrade() {
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/api/subscription/checkout", { method: "POST" });
      window.location.assign(url);
    } catch (error) {
      toast.add({ title: "Checkout not started", description: errorMessage(error), type: "error" });
      setBusy(false);
    }
  }

  async function cancelPlan() {
    setBusy(true);
    try {
      await api("/api/subscription/cancel", { method: "POST" });
      toast.add({ title: "Subscription cancelled", description: "Premium stays until the period ends.", type: "success" });
      reload();
    } catch (error) {
      toast.add({ title: "Could not cancel", description: errorMessage(error), type: "error" });
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <PageLoader label="Loading your subscription..." />;
  if (error || !plan) return <ErrorState message={error ?? "Subscription unavailable."} onRetry={reload} />;
  const premium = plan.plan === "premium";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-6">
        <VendorPageHeading
          eyebrow="Grow your restaurant"
          title="Subscription"
          description="Choose the plan that fits your menu and business goals."
        />
        <Card className="border-primary/15 bg-primary/[0.035] shadow-none">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Current subscription
              </p>
              <p className="mt-1 text-xl font-bold">{premium ? "Premium" : "Free"}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stats.data?.activeItems ?? 0} active menu items
              </p>
            </div>
            {premium ? (
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <p className="text-sm text-muted-foreground">
                  {plan.cancelAtPeriodEnd ? "Ends on" : "Renews on"} {plan.expiresAt ? formatDate(plan.expiresAt) : "-"}
                </p>
                {!plan.cancelAtPeriodEnd && (
                  <Button variant="outline" size="sm" disabled={busy} onClick={cancelPlan}>
                    Cancel subscription
                  </Button>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Upgrade to publish more than 3 items.</p>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <PlanCard
            name="Free"
            description="Everything you need to get started."
            features={freeFeatures}
          />
          <PlanCard
            name="Premium"
            description={`${formatPrice(plan.price)} per month. More room to grow.`}
            features={premiumFeatures}
            highlighted
            action={
              <Button className="w-full" onClick={startUpgrade} disabled={busy || premium}>
                {busy && <Spinner />}
                {premium ? "Current plan" : "Upgrade to Premium"} <ArrowRight aria-hidden="true" />
              </Button>
            }
          />
        </div>

        <Card className="border-border/70 shadow-none">
          <CardHeader className="flex-row items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Sparkles className="size-5" aria-hidden="true" />
            </div>
            <div>
              <CardTitle className="text-base">
                Secure subscription activation
              </CardTitle>
              <CardDescription className="mt-1 leading-relaxed">
                Premium should only activate after the server verifies the
                payment with Stripe. The client must not activate a plan by
                itself.
              </CardDescription>
            </div>
          </CardHeader>
        </Card>
      </div>
    </main>
  );
}

function PlanCard({
  name,
  description,
  features,
  highlighted = false,
  action,
}: {
  name: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  action?: ReactNode;
}) {
  return (
    <Card
      className={
        highlighted
          ? "relative overflow-hidden border-primary/30 shadow-none"
          : "border-border/70 shadow-none"
      }
    >
      {highlighted && (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-orange-400 to-amber-300" />
      )}
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xl">{name}</CardTitle>
          {highlighted ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              <Crown className="size-3.5" aria-hidden="true" />
              Recommended
            </span>
          ) : null}
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {features.map((feature) => (
            <li className="flex items-start gap-2.5 text-sm" key={feature}>
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        {action && <div className="mt-6">{action}</div>}
      </CardContent>
    </Card>
  );
}

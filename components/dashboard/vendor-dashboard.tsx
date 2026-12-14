"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  CreditCard,
  PackageCheck,
  Pizza,
  ShoppingBag,
  ShoppingBasket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BreakdownChart, OrdersChart } from "@/components/dashboard/charts";
import StatCard from "@/components/dashboard/stat-card";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { useApi } from "@/hooks/use-api";
import { formatDate, initials } from "@/lib/format";
import type { Order, Subscription, VendorStats } from "@/lib/types";
import {
  VendorPageHeading,
  VendorStatusBadge,
} from "@/components/dashboard/vendor-ui";

export default function VendorDashboard() {
  const stats = useApi<VendorStats>("/api/stats/vendor");
  const recent = useApi<Order[]>("/api/vendor/orders");
  const plan = useApi<Subscription>("/api/subscription");

  if (stats.loading) return <PageLoader label="Loading your dashboard..." />;
  if (!stats.data) return <ErrorState message={stats.error ?? "Dashboard unavailable."} onRetry={stats.reload} />;

  const { totalItems, activeItems, ordersByStatus, itemsByStatus, daily } = stats.data;
  const pendingOrders = ordersByStatus.pending ?? 0;
  const acceptedOrders = ordersByStatus.accepted ?? 0;
  const orders = recent.data ?? [];
  const planName = plan.data ? (plan.data.plan === "premium" ? "Premium" : "Free") : "-";

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-6">
        <VendorPageHeading
          eyebrow="Your restaurant at a glance"
          title="Vendor overview"
          description="A summary of your menu, orders, and subscription."
          action={
            <Button
              render={<Link href="/dashboard/vendor/menu-items/new" />}
              nativeButton={false}
            >
              <Pizza aria-hidden="true" />
              Add menu item
            </Button>
          }
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<ShoppingBag />} label="Total menu items" value={totalItems} caption="Across all approval statuses" />
          <StatCard icon={<PackageCheck />} label="Active items" value={activeItems} caption="Approved and available" tone="green" />
          <StatCard icon={<Clock3 />} label="Pending orders" value={pendingOrders} caption="Waiting for your response" tone="amber" />
          <StatCard icon={<Check />} label="Accepted orders" value={acceptedOrders} caption="Ready to fulfil" tone="brown" />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <OrdersChart data={daily} />
          <BreakdownChart
            title="Menu status"
            description="Your items by approval status"
            data={(["approved", "pending", "rejected", "inactive"] as const).map((status) => ({ name: status, count: itemsByStatus[status] ?? 0 }))}
          />
          <Card className="overflow-hidden border-border/70 shadow-none">
            <div className="h-1.5 bg-gradient-to-r from-primary via-orange-400 to-amber-300" />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-primary/20 px-2.5 py-1 text-xs font-medium text-primary">
                  Current plan
                </span>
                <CreditCard className="size-5 text-primary" />
              </div>
              <CardTitle className="pt-2 text-2xl">{planName}</CardTitle>
              <CardDescription>
                {plan.data?.expiresAt ? `Valid until ${formatDate(plan.data.expiresAt)}` : "Up to 3 active menu items."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Active menu items</span>
                <span className="text-muted-foreground">{activeItems}</span>
              </div>
              <Button
                variant="outline"
                className="mt-5 w-full"
                render={<Link href="/dashboard/vendor/subscription" />}
                nativeButton={false}
              >
                Explore subscription <ArrowRight aria-hidden="true" />
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/70 shadow-none">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="text-base">Recent customer orders</CardTitle>
              <CardDescription className="mt-1">
                Your latest requests that need attention.
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/dashboard/vendor/orders" />}
              nativeButton={false}
            >
              All orders <ArrowRight aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                    {initials(order.customer?.name ?? "?")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{order.customer?.name ?? "Deleted user"}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {order.itemName} · {formatDate(order.deliveryDate)}
                    </p>
                  </div>
                </div>
                <VendorStatusBadge status={order.status} />
              </div>
            ))}
            {orders.length === 0 && (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No customer orders yet.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border-primary/15 bg-primary/[0.035] shadow-none">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShoppingBasket className="size-5" />
              </div>
              <div>
                <p className="font-semibold">Need to update your menu?</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review availability and approval status for your items.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              render={<Link href="/dashboard/vendor/menu-items" />}
              nativeButton={false}
            >
              Manage menu <ArrowUpRight aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

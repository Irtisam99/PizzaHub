"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChartNoAxesCombined,
  Clock3,
  CreditCard,
  PackageCheck,
  Pizza,
  ShoppingBag,
  ShoppingBasket,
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
import { useVendorDashboard } from "@/components/dashboard/vendor-data";
import {
  VendorPageHeading,
  VendorStatusBadge,
} from "@/components/dashboard/vendor-ui";

export default function VendorDashboard() {
  const { menuItems, orders, activeItems } = useVendorDashboard();
  const pendingOrders = orders.filter((order) => order.status === "pending").length;
  const acceptedOrders = orders.filter(
    (order) => order.status === "accepted",
  ).length;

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
          <StatCard
            icon={<ShoppingBag />}
            label="Total menu items"
            value={menuItems.length.toString().padStart(2, "0")}
            caption={menuItems.length ? "Across all approval statuses" : "No menu items yet"}
            tone="red"
          />
          <StatCard
            icon={<PackageCheck />}
            label="Active items"
            value={activeItems.toString().padStart(2, "0")}
            caption="Approved and available"
            tone="green"
          />
          <StatCard
            icon={<Clock3 />}
            label="Pending orders"
            value={pendingOrders.toString().padStart(2, "0")}
            caption={pendingOrders ? "Waiting for your response" : "No pending orders"}
            tone="amber"
          />
          <StatCard
            icon={<Check />}
            label="Accepted orders"
            value={acceptedOrders.toString().padStart(2, "0")}
            caption={acceptedOrders ? "Ready to fulfill" : "No accepted orders"}
            tone="brown"
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.8fr)]">
          <Card className="min-w-0 border-border/70 shadow-none">
            <CardHeader className="flex-row items-start justify-between gap-3 pb-0">
              <div>
                <CardTitle className="text-base">Order activity</CardTitle>
                <CardDescription className="mt-1">
                  Order volume over time
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div
                className="flex h-[230px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-center"
                role="img"
                aria-label="Order activity chart is empty because there is no order data yet"
              >
                <ChartNoAxesCombined className="size-8 text-muted-foreground/60" />
                <p className="text-sm font-medium">No order activity yet</p>
                <p className="text-xs text-muted-foreground">
                  Order data will appear here when available.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-border/70 shadow-none">
            <div className="h-1.5 bg-gradient-to-r from-primary via-orange-400 to-amber-300" />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-primary/20 px-2.5 py-1 text-xs font-medium text-primary">
                  Current plan
                </span>
                <CreditCard className="size-5 text-primary" />
              </div>
              <CardTitle className="pt-2 text-2xl">—</CardTitle>
              <CardDescription>
                Subscription details are not loaded.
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
                    {order.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{order.customer}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {order.item} · {order.deliveryDate}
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

function StatCard({
  icon,
  label,
  value,
  caption,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  caption: string;
  tone: "red" | "green" | "amber" | "brown";
}) {
  const tones = {
    red: "bg-primary/10 text-primary",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-800",
    brown: "bg-secondary text-secondary-foreground",
  };

  return (
    <Card className="border-border/70 shadow-none">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
          </div>
          <span
            className={`flex size-10 items-center justify-center rounded-xl ${tones[tone]}`}
          >
            {icon}
          </span>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{caption}</p>
      </CardContent>
    </Card>
  );
}

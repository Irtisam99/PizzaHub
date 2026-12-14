"use client";

import Link from "next/link";
import { CircleCheck, CircleX, Clock3, ShoppingBasket } from "lucide-react";
import { OrdersChart } from "@/components/dashboard/charts";
import StatCard from "@/components/dashboard/stat-card";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import type { CustomerStats } from "@/lib/types";

export default function CustomerOverview() {
  const { data, error, loading, reload } = useApi<CustomerStats>("/api/stats/customer");

  if (loading) return <PageLoader label="Loading your dashboard..." />;
  if (!data) return <ErrorState message={error ?? "Dashboard unavailable."} onRetry={reload} />;

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading
        eyebrow="Welcome back"
        title="Customer overview"
        description="A summary of your orders."
        action={<Link href="/browse-menu" className={buttonVariants()}>Order something</Link>}
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<ShoppingBasket />} label="Total orders" value={data.totalOrders} />
        <StatCard icon={<Clock3 />} label="Pending" value={data.ordersByStatus.pending ?? 0} tone="amber" />
        <StatCard icon={<CircleCheck />} label="Accepted" value={data.ordersByStatus.accepted ?? 0} tone="green" />
        <StatCard icon={<CircleX />} label="Rejected" value={data.ordersByStatus.rejected ?? 0} tone="brown" />
      </div>
      <OrdersChart data={data.daily} />
    </main>
  );
}

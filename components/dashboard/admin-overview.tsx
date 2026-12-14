"use client";

import { ChefHat, Clock3, CreditCard, Pizza, Store, Users } from "lucide-react";
import { BreakdownChart, OrdersChart } from "@/components/dashboard/charts";
import StatCard from "@/components/dashboard/stat-card";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { useApi } from "@/hooks/use-api";
import { menuCategories, type AdminStats } from "@/lib/types";

export default function AdminOverview() {
  const { data, error, loading, reload } = useApi<AdminStats>("/api/stats/admin");

  if (loading) return <PageLoader label="Loading platform statistics..." />;
  if (!data) return <ErrorState message={error ?? "Dashboard unavailable."} onRetry={reload} />;

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading eyebrow="Platform at a glance" title="Admin overview" description="Users, menu items and payments across PizzaHub." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={<Users />} label="Registered users" value={data.totalUsers} />
        <StatCard icon={<Store />} label="Vendors" value={data.totalVendors} tone="brown" />
        <StatCard icon={<ChefHat />} label="Customers" value={data.totalCustomers} tone="green" />
        <StatCard icon={<Pizza />} label="Menu items" value={data.totalMenuItems} />
        <StatCard icon={<Clock3 />} label="Pending menu items" value={data.pendingMenuItems} tone="amber" />
        <StatCard icon={<CreditCard />} label="Transactions" value={data.totalTransactions} tone="green" />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <OrdersChart data={data.daily} />
        <BreakdownChart
          title="Menu by category"
          description="Submitted items in each category"
          data={menuCategories.map((category) => ({ name: category.split(" ")[0], count: data.itemsByCategory[category] ?? 0 }))}
        />
      </div>
    </main>
  );
}

"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { formatDate } from "@/lib/format";
import type { DailyOrders } from "@/lib/types";

function ChartCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Card className="min-w-0 border-border/70 shadow-none">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

const ordersConfig = { orders: { label: "Orders", color: "var(--chart-1)" } } satisfies ChartConfig;

export function OrdersChart({ data }: { data: DailyOrders[] }) {
  return (
    <ChartCard title="Order activity" description="Orders placed in the last 14 days">
      <ChartContainer config={ordersConfig} className="aspect-auto h-64 w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} minTickGap={16} tickFormatter={(value) => formatDate(value).slice(0, -5)} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
          <ChartTooltip content={<ChartTooltipContent labelFormatter={(value) => formatDate(String(value))} />} />
          <Bar dataKey="orders" fill="var(--color-orders)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </ChartCard>
  );
}

const countConfig = { count: { label: "Count", color: "var(--chart-2)" } } satisfies ChartConfig;

export function BreakdownChart({ title, description, data }: { title: string; description: string; data: { name: string; count: number }[] }) {
  return (
    <ChartCard title={title} description={description}>
      {data.some((row) => row.count > 0) ? (
        <ChartContainer config={countConfig} className="aspect-auto h-64 w-full">
          <BarChart data={data} layout="vertical" accessibilityLayer>
            <CartesianGrid horizontal={false} />
            <XAxis type="number" allowDecimals={false} hide />
            <YAxis type="category" dataKey="name" width={110} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={6} />
          </BarChart>
        </ChartContainer>
      ) : (
        <p className="flex h-64 items-center justify-center text-sm text-muted-foreground">No data yet.</p>
      )}
    </ChartCard>
  );
}

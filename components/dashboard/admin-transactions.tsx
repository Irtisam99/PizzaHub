"use client";

import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { EmptyState, ErrorState, PageLoader } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import type { Transaction } from "@/lib/types";

/** Read only on purpose: payment records come from Stripe and are never edited here. */
export default function AdminTransactions() {
  const { data, error, loading, reload } = useApi<Transaction[]>("/api/admin/transactions");

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading eyebrow="Payments" title="Transactions" description="Subscription payments reported by Stripe." />
      <Card className="border-border/70 shadow-none">
        {loading ? (
          <PageLoader label="Loading transactions..." />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data?.length ? (
          <EmptyState title="No transactions yet" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Vendor</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((t) => (
                <TableRow key={t.id}>
                  <TableCell>
                    <p className="font-medium">{t.vendor?.name ?? "Deleted vendor"}</p>
                    <p className="text-xs text-muted-foreground">{t.vendor?.email}</p>
                  </TableCell>
                  <TableCell className="capitalize">{t.plan}</TableCell>
                  <TableCell className="font-medium">{t.amount.toLocaleString("en-US")} {t.currency.toUpperCase()}</TableCell>
                  <TableCell>
                    <Badge variant={t.status === "paid" ? "outline" : "destructive"} className="capitalize">{t.status}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(t.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </main>
  );
}

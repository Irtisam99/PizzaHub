"use client";

import { useMemo, useState } from "react";
import {
  Check,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { formatDate, initials } from "@/lib/format";
import type { Order } from "@/lib/types";
import {
  VendorPageHeading,
  VendorStatusBadge,
} from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

export default function VendorOrders() {
  const { data, error, loading, reload } = useApi<Order[]>("/api/vendor/orders");
  const orders = useMemo(() => data ?? [], [data]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        const statusMatch = filter === "all" || order.status === filter;
        const term = search.trim().toLowerCase();
        const searchMatch =
          !term ||
          (order.customer?.name.toLowerCase().includes(term) ?? false) ||
          order.itemName.toLowerCase().includes(term) ||
          order.id.toLowerCase().includes(term);
        return statusMatch && searchMatch;
      }),
    [filter, orders, search],
  );
  const pendingCount = orders.filter(
    (order) => order.status === "pending",
  ).length;

  async function respond(orderId: string, status: "accepted" | "rejected") {
    setBusyId(orderId);
    try {
      await api(`/api/vendor/orders/${orderId}`, { method: "PATCH", body: { status } });
      toast.add({ title: `Order ${status}`, type: "success" });
    } catch (error) {
      toast.add({ title: "Order not updated", description: errorMessage(error), type: "error" });
    } finally {
      setBusyId(null);
      reload();
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-6">
        <VendorPageHeading
          eyebrow="Keep service moving"
          title="Customer orders"
          description="Review delivery requests and respond to pending orders."
        />
        <Card className="border-border/70 shadow-none">
          <CardHeader className="gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base">Order requests</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {pendingCount} pending · Respond to each request once.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative block sm:w-56">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-9 pl-8"
                  placeholder="Search orders..."
                  aria-label="Search orders"
                />
              </label>
              <Select
                value={filter}
                onValueChange={(value) => setFilter(value ?? "all")}
              >
                <SelectTrigger className="h-9 sm:w-36" aria-label="Filter orders">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          {loading ? (
            <PageLoader label="Loading orders..." />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : filteredOrders.length ? (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Customer</TableHead>
                  <TableHead>Item &amp; message</TableHead>
                  <TableHead>Delivery details</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="min-w-40">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                          {initials(order.customer?.name ?? "?")}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {order.customer?.name ?? "Deleted user"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {order.customer?.email} · {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-48 whitespace-normal">
                      <p className="font-medium">{order.itemName}</p>
                      {order.itemRemoved && <p className="text-xs text-destructive">No longer on the menu</p>}
                      <p className="mt-0.5 max-w-56 text-xs text-muted-foreground">
                        {order.message}
                      </p>
                    </TableCell>
                    <TableCell className="min-w-48 whitespace-normal">
                      <p className="font-medium">{formatDate(order.deliveryDate)}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3 shrink-0" aria-hidden="true" />
                        {order.deliveryAddress}
                      </p>
                    </TableCell>
                    <TableCell>
                      <VendorStatusBadge status={order.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      {order.status === "pending" ? (
                        <div className="inline-flex items-center gap-1">
                          <Button
                            size="sm"
                            className="h-7 px-2"
                            disabled={busyId === order.id}
                            onClick={() => respond(order.id, "accepted")}
                            aria-label={`Accept order for ${order.itemName}`}
                          >
                            <Check aria-hidden="true" />
                            <span className="hidden sm:inline">Accept</span>
                          </Button>
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="text-muted-foreground hover:text-destructive"
                            disabled={busyId === order.id}
                            onClick={() => respond(order.id, "rejected")}
                            aria-label={`Reject order for ${order.itemName}`}
                          >
                            <X aria-hidden="true" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {order.status === "cancelled" ? "Cancelled" : "Responded"}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="px-6 py-12 text-center text-sm text-muted-foreground">
              {orders.length === 0
                ? "No customer orders yet."
                : "No orders match your search or filter."}
            </div>
          )}
          <div className="border-t px-4 py-3 text-xs text-muted-foreground">
            Only pending orders can be accepted or rejected.
          </div>
        </Card>
      </div>
    </main>
  );
}

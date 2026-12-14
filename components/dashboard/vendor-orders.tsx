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
import { useVendorDashboard } from "@/components/dashboard/vendor-data";
import {
  VendorPageHeading,
  VendorStatusBadge,
} from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

export default function VendorOrders() {
  const { orders } = useVendorDashboard();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        const statusMatch = filter === "all" || order.status === filter;
        const term = search.trim().toLowerCase();
        const searchMatch =
          !term ||
          order.customer.toLowerCase().includes(term) ||
          order.item.toLowerCase().includes(term) ||
          order.id.toLowerCase().includes(term);
        return statusMatch && searchMatch;
      }),
    [filter, orders, search],
  );
  const pendingCount = orders.filter(
    (order) => order.status === "pending",
  ).length;

  function respond(orderId: string, status: "accepted" | "rejected") {
    toast.add({
      title: "Order actions are not connected",
      description: `Order ${orderId} was not ${status}. Connect the orders API to respond.`,
      type: "error",
    });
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
          {filteredOrders.length ? (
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
                          {order.initials}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {order.customer}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {order.id} · {order.requestedAt}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-48 whitespace-normal">
                      <p className="font-medium">{order.item}</p>
                      <p className="mt-0.5 max-w-56 text-xs text-muted-foreground">
                        {order.message}
                      </p>
                    </TableCell>
                    <TableCell className="min-w-48 whitespace-normal">
                      <p className="font-medium">{order.deliveryDate}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3 shrink-0" aria-hidden="true" />
                        {order.address}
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
                            onClick={() => respond(order.id, "accepted")}
                            aria-label={`Accept order ${order.id}`}
                          >
                            <Check aria-hidden="true" />
                            <span className="hidden sm:inline">Accept</span>
                          </Button>
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => respond(order.id, "rejected")}
                            aria-label={`Reject order ${order.id}`}
                          >
                            <X aria-hidden="true" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Responded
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

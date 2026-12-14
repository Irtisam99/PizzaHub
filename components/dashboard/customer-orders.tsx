"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import OrderTimeline from "@/components/dashboard/order-timeline";
import { VendorPageHeading, VendorStatusBadge } from "@/components/dashboard/vendor-ui";
import { EmptyState, ErrorState, PageLoader } from "@/components/shared/states";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function CustomerOrders() {
  const { data, error, loading, reload } = useApi<Order[]>("/api/orders");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const selected = data?.find((order) => order.id === selectedId);

  async function cancel(order: Order) {
    setCancellingId(order.id);
    try {
      await api(`/api/orders/${order.id}/cancel`, { method: "PATCH" });
      toast.add({ title: "Order cancelled", type: "success" });
    } catch (error) {
      toast.add({ title: "Order not cancelled", description: errorMessage(error), type: "error" });
    } finally {
      setCancellingId(null);
      reload();
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading eyebrow="Your food" title="My orders" description="Track requests and cancel the ones still pending." />
      <Card className="border-border/70 shadow-none">
        {loading ? (
          <PageLoader label="Loading your orders..." />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data?.length ? (
          <EmptyState title="No orders yet" action={<Link href="/browse-menu" className={buttonVariants()}>Explore Pizza Menu</Link>} />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Item</TableHead>
                <TableHead>Restaurant</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="min-w-52">
                    <div className="flex items-center gap-3">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-secondary">
                        {order.itemImage && <Image src={order.itemImage} alt="" fill sizes="48px" className="object-cover" />}
                      </div>
                      <div>
                        <p className="font-medium">{order.itemName}</p>
                        <p className="text-xs text-muted-foreground">{formatPrice(order.price)}</p>
                        {order.itemRemoved && <p className="text-xs text-destructive">No longer on the menu</p>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{order.vendor?.name ?? "Unavailable"}</TableCell>
                  <TableCell className="min-w-48 whitespace-normal">
                    <p className="font-medium">{formatDate(order.deliveryDate)}</p>
                    <p className="text-xs text-muted-foreground">{order.deliveryAddress}</p>
                  </TableCell>
                  <TableCell>{formatDate(order.createdAt)}</TableCell>
                  <TableCell><VendorStatusBadge status={order.status} /></TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setSelectedId(order.id)}>Details</Button>
                      {order.status === "pending" && (
                        <Button size="sm" variant="destructive" disabled={cancellingId === order.id} onClick={() => cancel(order)}>
                          Cancel
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelectedId(null)}>
        {selected && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selected.itemName}</DialogTitle>
              <DialogDescription>
                From {selected.vendor?.name ?? "a restaurant"} · {formatPrice(selected.price)}
              </DialogDescription>
            </DialogHeader>
            <dl className="space-y-2 text-sm">
              <div><dt className="font-medium">Delivery address</dt><dd className="text-muted-foreground">{selected.deliveryAddress}</dd></div>
              <div><dt className="font-medium">Your message</dt><dd className="text-muted-foreground">{selected.message || "None"}</dd></div>
            </dl>
            <OrderTimeline order={selected} />
            {(selected.status === "pending" || selected.status === "accepted") && (
              <Button onClick={() => toast.add({ title: "Pay on delivery", description: "Please pay the rider when your food arrives." })}>
                Pay now
              </Button>
            )}
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
}

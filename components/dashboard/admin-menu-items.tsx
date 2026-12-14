"use client";

import { useState } from "react";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { VendorPageHeading, VendorStatusBadge } from "@/components/dashboard/vendor-ui";
import { EmptyState, ErrorState, PageLoader } from "@/components/shared/states";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { useApi } from "@/hooks/use-api";
import { useDebounced } from "@/hooks/use-debounced";
import { api, errorMessage } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { menuCategories, type MenuItem, type MenuStatus } from "@/lib/types";

const statuses: MenuStatus[] = ["pending", "approved", "rejected", "inactive"];

export default function AdminMenuItems() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [preview, setPreview] = useState<MenuItem | null>(null);
  const [toDelete, setToDelete] = useState<MenuItem | null>(null);
  const query = new URLSearchParams({ search: useDebounced(search), status, category });
  const { data, error, loading, reload } = useApi<MenuItem[]>(`/api/admin/menu-items?${query}`);

  async function run(request: () => Promise<unknown>, success: string) {
    try {
      await request();
      toast.add({ title: success, type: "success" });
      reload();
    } catch (error) {
      toast.add({ title: "Action failed", description: errorMessage(error), type: "error" });
    }
  }

  const setItemStatus = (item: MenuItem, next: string) =>
    run(() => api(`/api/admin/menu-items/${item.id}/status`, { method: "PATCH", body: { status: next } }), `${item.itemName} marked ${next}`);

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading eyebrow="Content review" title="Manage menu items" description="Approve, reject or remove submitted dishes." />
      <Card className="border-border/70 shadow-none">
        <CardHeader className="flex flex-col gap-2 border-b sm:flex-row">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by item name" aria-label="Search items" className="h-10 sm:max-w-xs" />
          <NativeSelect value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <NativeSelectOption value="">All statuses</NativeSelectOption>
            {statuses.map((value) => <NativeSelectOption key={value} value={value}>{value}</NativeSelectOption>)}
          </NativeSelect>
          <NativeSelect value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <NativeSelectOption value="">All categories</NativeSelectOption>
            {menuCategories.map((value) => <NativeSelectOption key={value} value={value}>{value}</NativeSelectOption>)}
          </NativeSelect>
        </CardHeader>
        {loading ? (
          <PageLoader label="Loading menu items..." />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data?.length ? (
          <EmptyState title="No menu items found" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Item</TableHead>
                <TableHead>Restaurant</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="min-w-52">
                    <button type="button" onClick={() => setPreview(item)} className="flex items-center gap-3 text-left">
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-secondary">
                        {item.images[0] && <Image src={item.images[0]} alt="" fill sizes="48px" className="object-cover" />}
                      </span>
                      <span>
                        <span className="block font-medium underline-offset-4 hover:underline">{item.itemName}</span>
                        <span className="text-xs text-muted-foreground">{item.category}</span>
                      </span>
                    </button>
                  </TableCell>
                  <TableCell>{item.vendor?.name ?? "Unknown"}</TableCell>
                  <TableCell>{formatPrice(item.price)}</TableCell>
                  <TableCell><VendorStatusBadge status={item.status} /></TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-2">
                      {item.status === "pending" ? (
                        <>
                          <Button size="sm" onClick={() => setItemStatus(item, "approved")}>Approve</Button>
                          <Button size="sm" variant="destructive" onClick={() => setItemStatus(item, "rejected")}>Reject</Button>
                        </>
                      ) : (
                        <NativeSelect value={item.status} onChange={(e) => setItemStatus(item, e.target.value)} aria-label={`Change status of ${item.itemName}`}>
                          {statuses.map((value) => <NativeSelectOption key={value} value={value}>{value}</NativeSelectOption>)}
                        </NativeSelect>
                      )}
                      <Button size="icon-sm" variant="ghost" aria-label={`Delete ${item.itemName}`} onClick={() => setToDelete(item)}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <Dialog open={Boolean(preview)} onOpenChange={(open) => !open && setPreview(null)}>
        {preview && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{preview.itemName}</DialogTitle>
              <DialogDescription>{preview.category} · {preview.location} · {formatPrice(preview.price)}</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-2">
              {preview.images.map((image) => (
                <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-secondary">
                  <Image src={image} alt={preview.itemName} fill sizes="240px" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm leading-6">{preview.description}</p>
          </DialogContent>
        )}
      </Dialog>

      <AlertDialog open={Boolean(toDelete)} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {toDelete?.itemName}?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone. Its pending and upcoming accepted orders will be cancelled.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep item</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                const item = toDelete!;
                setToDelete(null);
                void run(() => api(`/api/admin/menu-items/${item.id}`, { method: "DELETE" }), "Item deleted");
              }}
            >
              Delete item
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}

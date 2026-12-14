"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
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
import type { MenuItem } from "@/lib/types";
import {
  formatPrice,
  LocationText,
  MenuArtwork,
  VendorPageHeading,
  VendorStatusBadge,
} from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

export default function VendorMenuItems() {
  const { data, error, loading, reload } = useApi<MenuItem[]>("/api/vendor/menu-items");
  const menuItems = useMemo(() => data ?? [], [data]);
  const activeItems = menuItems.filter((item) => item.status === "approved").length;
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredItems = useMemo(
    () =>
      menuItems.filter((item) => {
        const statusMatch = filter === "all" || item.status === filter;
        const term = search.trim().toLowerCase();
        const searchMatch =
          !term ||
          item.itemName.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term);
        return statusMatch && searchMatch;
      }),
    [filter, menuItems, search],
  );
  const itemToDelete = menuItems.find((item) => item.id === deleteId);

  async function handleAvailability(item: MenuItem, available: boolean) {
    setBusyId(item.id);
    try {
      await api(`/api/vendor/menu-items/${item.id}/availability`, { method: "PATCH", body: { available } });
      toast.add({ title: available ? "Item is available again" : "Item hidden from customers", type: "success" });
      reload();
    } catch (error) {
      toast.add({ title: "Availability not changed", description: errorMessage(error), type: "error" });
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    const id = deleteId;
    setDeleteId(null);
    try {
      await api(`/api/vendor/menu-items/${id}`, { method: "DELETE" });
      toast.add({ title: "Menu item deleted", type: "success" });
      reload();
    } catch (error) {
      toast.add({ title: "Item not deleted", description: errorMessage(error), type: "error" });
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-6">
        <VendorPageHeading
          eyebrow="Your restaurant's offerings"
          title="My menu items"
          description="Manage approval status, pricing, and item availability."
          action={
            <Button
              render={<Link href="/dashboard/vendor/menu-items/new" />}
              nativeButton={false}
            >
              <Plus aria-hidden="true" />
              Add menu item
            </Button>
          }
        />
        <Card className="border-border/70 shadow-none">
          <CardHeader className="gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base">All menu items</CardTitle>
              <CardDescription className="mt-1">
                {menuItems.length} menu items · {activeItems} active
              </CardDescription>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative block sm:w-56">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-9 pl-8"
                  placeholder="Search menu..."
                  aria-label="Search menu items"
                />
              </label>
              <Select
                value={filter}
                onValueChange={(value) => setFilter(value ?? "all")}
              >
                <SelectTrigger
                  className="h-9 sm:w-36"
                  aria-label="Filter menu items by approval status"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          {loading ? (
            <PageLoader label="Loading your menu..." />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : filteredItems.length ? (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Menu item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Approval</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell className="min-w-52">
                      <div className="flex items-center gap-3">
                        <MenuArtwork index={index} />
                        <div>
                          <p className="font-medium text-foreground">{item.itemName}</p>
                          <LocationText>{item.location}</LocationText>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-40 text-muted-foreground">
                      {item.category}
                    </TableCell>
                    <TableCell className="font-medium">
                      {formatPrice(item.price)}
                    </TableCell>
                    <TableCell>
                      <VendorStatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={item.status === "approved"}
                          disabled={busyId === item.id || !["approved", "inactive"].includes(item.status)}
                          onCheckedChange={(checked) => handleAvailability(item, checked)}
                          aria-label={`Set ${item.itemName} availability`}
                        />
                        <span className="text-xs text-muted-foreground">
                          {item.status === "approved" ? "Available" : item.status === "inactive" ? "Hidden" : "Unavailable"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          render={
                            <Link
                              href={`/dashboard/vendor/menu-items/${item.id}/edit`}
                            />
                          }
                          nativeButton={false}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-muted-foreground hover:text-destructive"
                          aria-label={`Delete ${item.itemName}`}
                          onClick={() => setDeleteId(item.id)}
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <Search className="size-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-medium">No menu items found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try another search or approval filter.
              </p>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
            <span>Rejected items are never shown to customers.</span>
            <span>{filteredItems.length} shown</span>
          </div>
        </Card>
      </div>

      <AlertDialog
        open={Boolean(deleteId)}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {itemToDelete?.itemName ?? "this menu item"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This removes the item permanently and cancels its pending and upcoming accepted orders.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep item</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Delete item
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}

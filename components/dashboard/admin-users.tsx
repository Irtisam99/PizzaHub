"use client";

import { useState } from "react";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { EmptyState, ErrorState, PageLoader } from "@/components/shared/states";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { formatDate, initials } from "@/lib/format";
import type { AdminUser } from "@/lib/types";

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const query = new URLSearchParams({ search: useDebounced(search), role });
  const { data, error, loading, reload } = useApi<AdminUser[]>(`/api/admin/users?${query}`);

  async function toggleBlock(user: AdminUser) {
    try {
      await api(`/api/admin/users/${user.id}/block`, { method: "PATCH", body: { isBlocked: !user.isBlocked } });
      toast.add({ title: user.isBlocked ? "User unblocked" : "User blocked", type: "success" });
      reload();
    } catch (error) {
      toast.add({ title: "Could not update user", description: errorMessage(error), type: "error" });
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <VendorPageHeading eyebrow="People" title="Manage users" description="Search accounts and block or unblock them." />
      <Card className="border-border/70 shadow-none">
        <CardHeader className="flex flex-col gap-2 border-b sm:flex-row">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" aria-label="Search users" className="h-10 sm:max-w-xs" />
          <NativeSelect value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">
            <NativeSelectOption value="">All roles</NativeSelectOption>
            <NativeSelectOption value="customer">Customers</NativeSelectOption>
            <NativeSelectOption value="vendor">Vendors</NativeSelectOption>
            <NativeSelectOption value="admin">Admins</NativeSelectOption>
          </NativeSelect>
        </CardHeader>
        {loading ? (
          <PageLoader label="Loading users..." />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data?.length ? (
          <EmptyState title="No users found" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="min-w-56">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.image ?? undefined} alt="" />
                        <AvatarFallback>{initials(user.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="capitalize">{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={user.isBlocked ? "destructive" : "outline"}>{user.isBlocked ? "Blocked" : "Active"}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setSelected(user)}>Details</Button>
                      {user.role !== "admin" && (
                        <Button size="sm" variant={user.isBlocked ? "secondary" : "destructive"} onClick={() => toggleBlock(user)}>
                          {user.isBlocked ? "Unblock" : "Block"}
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

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selected.name}</DialogTitle>
              <DialogDescription>{selected.email}</DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <dt className="font-medium">Role</dt><dd className="capitalize">{selected.role}</dd>
              <dt className="font-medium">Joined</dt><dd>{selected.createdAt ? formatDate(selected.createdAt) : "-"}</dd>
              {selected.role === "vendor" && (
                <>
                  <dt className="font-medium">Restaurant</dt><dd>{selected.businessName || "-"}</dd>
                  <dt className="font-medium">Plan</dt><dd className="capitalize">{selected.subscriptionPlan}</dd>
                </>
              )}
            </dl>
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
}

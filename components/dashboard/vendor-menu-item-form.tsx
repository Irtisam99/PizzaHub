"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { Spinner } from "@/components/ui/spinner";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { menuCategories, type MenuItem } from "@/lib/types";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

const MAX_SIZE = 2 * 1024 * 1024;
const MAX_TOTAL = 4 * 1024 * 1024;

export default function VendorMenuItemForm({ itemId }: { itemId?: string }) {
  if (!itemId) return <ItemForm />;
  return <EditItem itemId={itemId} />;
}

function EditItem({ itemId }: { itemId: string }) {
  const { data, error, loading } = useApi<MenuItem>(`/api/vendor/menu-items/${encodeURIComponent(itemId)}`);
  if (loading) return <PageLoader label="Loading menu item..." />;
  if (error || !data) return <ErrorState message={error ?? "Menu item not found."} />;
  return <ItemForm item={data} />;
}

function ItemForm({ item }: { item?: MenuItem }) {
  const router = useRouter();
  const [form, setForm] = useState({
    itemName: item?.itemName ?? "",
    category: (item?.category ?? "") as string,
    description: item?.description ?? "",
    price: item ? String(item.price) : "",
    location: item?.location ?? "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fail = (title: string, description: string) => toast.add({ title, description, type: "error" });

    if (!form.category) return fail("Choose a category", "Select a category before saving.");
    if (!(Number(form.price) > 0)) return fail("Enter a valid price", "The price must be greater than zero.");
    if (!item && !files.length) return fail("Add an image", "Upload at least one photo of the item.");
    if (files.length > 4) return fail("Too many images", "Upload up to 4 images.");
    if (files.some((file) => file.size > MAX_SIZE) || files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL) {
      return fail("Images too large", "Each image must be under 2 MB and 4 MB in total.");
    }

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.set(key, value));
    files.forEach((file) => body.append("images", file));

    setSaving(true);
    try {
      await api(item ? `/api/vendor/menu-items/${item.id}` : "/api/vendor/menu-items", {
        method: item ? "PATCH" : "POST",
        body,
      });
      toast.add({ title: item ? "Changes submitted for review" : "Item submitted for approval", type: "success" });
      router.push("/dashboard/vendor/menu-items");
    } catch (error) {
      fail("Item not saved", errorMessage(error));
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="space-y-6">
        <VendorPageHeading
          eyebrow="Menu management"
          title={item ? "Edit menu item" : "Add menu item"}
          description={
            item
              ? "Update the item details for your restaurant."
              : "Add a new dish to your restaurant's menu."
          }
          action={
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/vendor/menu-items")}
            >
              <ArrowLeft aria-hidden="true" />
              Back to menu
            </Button>
          }
        />
        <Card className="border-border/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Item details</CardTitle>
            <CardDescription>
              New and edited items are pending until an admin approves them.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="item-name">Item name</Label>
                  <Input
                    id="item-name"
                    required
                    maxLength={80}
                    value={form.itemName}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        itemName: event.target.value,
                      }))
                    }
                    placeholder="Enter item name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-category">Category</Label>
                  <Select
                    value={form.category}
                    onValueChange={(value) =>
                      setForm((current) => ({
                        ...current,
                        category: value ?? "",
                      }))
                    }
                  >
                    <SelectTrigger id="item-category" className="w-full">
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {menuCategories.map((category) => (
                        <SelectItem value={category} key={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-price">Price (BDT)</Label>
                  <Input
                    id="item-price"
                    required
                    min="1"
                    step="1"
                    type="number"
                    value={form.price}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        price: event.target.value,
                      }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-location">Location (area / city)</Label>
                  <Input
                    id="item-location"
                    required
                    maxLength={100}
                    value={form.location}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        location: event.target.value,
                      }))
                    }
                    placeholder="Area / city"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="item-description">Description</Label>
                <Textarea
                  id="item-description"
                  required
                  maxLength={500}
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Enter item description"
                  className="min-h-28"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="item-image">Item image</Label>
                <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ImagePlus className="size-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">
                        {files.length ? files.map((file) => file.name).join(", ") : "Upload clear photos of your item"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        JPG, PNG or WebP, up to 4 images of 2 MB each.{item ? " New images replace the current ones." : ""}
                      </p>
                    </div>
                    <Input
                      id="item-image"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      multiple
                      className="h-auto max-w-full sm:max-w-64"
                      onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-end">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.push("/dashboard/vendor/menu-items")}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Spinner />}
                  {saving ? "Uploading..." : item ? "Save changes" : "Add pending item"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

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
import {
  menuCategories,
  useVendorDashboard,
  type VendorMenuItem,
} from "@/components/dashboard/vendor-data";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { toast } from "@/components/ui/toast";

function getInitialForm(item?: VendorMenuItem) {
  return {
    name: item?.name ?? "",
    category: item?.category ?? "",
    description: item?.description ?? "",
    price: item ? String(item.price) : "",
    location: item?.location ?? "",
    imageName: item?.imageName ?? "",
  };
}

export default function VendorMenuItemForm({
  itemId,
}: {
  itemId?: string;
}) {
  const router = useRouter();
  const { menuItems } = useVendorDashboard();
  const item = itemId ? menuItems.find((current) => current.id === itemId) : undefined;
  const [form, setForm] = useState(() => getInitialForm(item));
  const [imageName, setImageName] = useState(form.imageName);

  if (itemId && !item) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Menu item not found</CardTitle>
            <CardDescription>
              It may have been deleted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={() => router.push("/dashboard/vendor/menu-items")}>
              <ArrowLeft aria-hidden="true" />
              Back to menu items
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.category) {
      toast.add({
        title: "Choose a category",
        description: "Select a category before saving this menu item.",
        type: "error",
      });
      return;
    }

    const category = menuCategories.find(
      (candidate) => candidate === form.category,
    );
    if (!category) {
      toast.add({
        title: "Choose a valid category",
        description: "Select one of the available menu categories.",
        type: "error",
      });
      return;
    }

    const price = Number(form.price);
    if (!Number.isFinite(price) || price <= 0) {
      toast.add({
        title: "Enter a valid price",
        description: "The item price must be greater than zero.",
        type: "error",
      });
      return;
    }

    toast.add({
      title: "Item not saved",
      description:
        "Connect the vendor menu API and ImgBB upload before saving items.",
      type: "error",
    });

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    console.log("Form submitted:", data);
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
              New items are submitted as pending and require admin approval.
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
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        name: event.target.value,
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
                        {imageName || "Upload a clear image of your item"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        JPG, PNG, or WebP. The image is required for new items.
                      </p>
                    </div>
                    <Input
                      id="item-image"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      required={!item}
                      className="h-auto max-w-full sm:max-w-64"
                      onChange={(event) =>
                        setImageName(event.target.files?.[0]?.name ?? item?.imageName ?? "")
                      }
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  ImgBB upload is not connected yet. The selected file name is
                  shown, but the file is not uploaded.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-end">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.push("/dashboard/vendor/menu-items")}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {item ? "Save changes" : "Add pending item"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

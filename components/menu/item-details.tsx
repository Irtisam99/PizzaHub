"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Crown, MapPin, Store } from "lucide-react";
import { ErrorState, PageLoader } from "@/components/shared/states";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { MenuItem, Role } from "@/lib/types";

export default function ItemDetails({ itemId, userId, role }: { itemId: string; userId: string; role: Role }) {
  const { data: item, error, loading } = useApi<MenuItem>(`/api/menu-items/${encodeURIComponent(itemId)}`);
  const [selected, setSelected] = useState(0);

  if (loading) return <PageLoader label="Fetching this dish..." />;
  if (error || !item) {
    return (
      <div>
        <ErrorState message={error ?? "This menu item does not exist."} />
        <div className="text-center">
          <Link href="/browse-menu" className={buttonVariants({ variant: "outline" })}>Back to menu</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Link href="/browse-menu" className={buttonVariants({ variant: "ghost", className: "mb-6" })}>
        <ArrowLeft aria-hidden="true" /> Back to menu
      </Link>
      <div className="grid animate-page-in gap-10 lg:grid-cols-2">
        <div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary shadow-2xl shadow-primary/15">
            <Image src={item.images[selected]} alt={item.itemName} fill loading="eager" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          {item.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {item.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={index === selected}
                  className="relative aspect-square overflow-hidden rounded-xl border-2 border-transparent aria-pressed:border-primary"
                >
                  <Image src={image} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-bold tracking-wide text-accent-foreground uppercase">{item.category}</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{item.itemName}</h1>
            <p className="mt-4 text-3xl font-extrabold text-primary">{formatPrice(item.price)}</p>
            <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
          </div>
          <dl className="space-y-3 rounded-3xl border border-border/70 bg-card p-5 text-sm shadow-sm">
            <div className="flex items-center gap-2">
              <dt><MapPin className="size-4 text-primary" aria-label="Location" /></dt>
              <dd>{item.location}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt><Store className="size-4 text-primary" aria-label="Restaurant" /></dt>
              <dd className="flex items-center gap-2">
                {item.vendor?.name}
                {item.vendor?.premium && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2 py-0.5 text-xs font-semibold text-stone-900">
                    <Crown className="size-3" aria-hidden="true" /> Premium
                  </span>
                )}
              </dd>
            </div>
          </dl>
          <OrderPanel item={item} userId={userId} role={role} />
        </div>
      </div>
    </>
  );
}

function OrderPanel({ item, userId, role }: { item: MenuItem; userId: string; role: Role }) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [today] = useState(() => new Date().toLocaleDateString("en-CA"));

  const blocked =
    item.status !== "approved" ? "This item is not available to order."
    : item.vendorId === userId ? "This is your own item, so you cannot order it."
    : role !== "customer" ? "Only customer accounts can place orders."
    : null;

  if (blocked) return <p className="rounded-2xl bg-muted p-4 text-sm">{blocked}</p>;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    try {
      await api("/api/orders", {
        method: "POST",
        body: {
          itemId: item.id,
          deliveryDate: data.get("deliveryDate"),
          deliveryAddress: data.get("deliveryAddress"),
          message: data.get("message"),
        },
      });
      toast.add({ title: "Order placed", description: "Track it from your dashboard.", type: "success" });
      form.reset();
      setOpen(false);
    } catch (error) {
      toast.add({ title: "Order not placed", description: errorMessage(error), type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) {
    return <Button size="lg" onClick={() => setOpen(true)}>Order</Button>;
  }

  return (
    <Card className="border-border/70">
      <CardHeader>
        <CardTitle>Place your order</CardTitle>
        <CardDescription>No online payment needed. Pay when your food arrives.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="deliveryDate">Delivery date</Label>
            <Input id="deliveryDate" name="deliveryDate" type="date" min={today} required className="h-10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deliveryAddress">Delivery address</Label>
            <Input id="deliveryAddress" name="deliveryAddress" maxLength={250} required className="h-10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Additional message / special instructions</Label>
            <Textarea id="message" name="message" maxLength={300} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={submitting}>
              {submitting && <Spinner />}
              {submitting ? "Placing order..." : "Confirm order"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

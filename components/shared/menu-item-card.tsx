import Image from "next/image";
import Link from "next/link";
import { Crown, MapPin, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

/** Every card has the same image ratio and height so grids line up. */
export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/15">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {item.images[0] && (
          <Image
            src={item.images[0]}
            alt={item.itemName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
        {item.vendor?.premium && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-amber-300 px-2.5 py-1 text-xs font-semibold text-stone-900">
            <Crown className="size-3.5" aria-hidden="true" />
            Premium
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="truncate text-xs font-semibold tracking-wide text-primary uppercase">
          {item.category}
        </p>
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-semibold">{item.itemName}</h3>
          <p className="shrink-0 text-lg font-bold text-primary">{formatPrice(item.price)}</p>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.location}</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Store className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.vendor?.name}</span>
        </p>
        <Link href={`/menu/${item.id}`} className={buttonVariants({ className: "mt-4 w-full" })}>
          View Details
        </Link>
      </div>
    </article>
  );
}

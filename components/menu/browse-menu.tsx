"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import MenuItemCard from "@/components/shared/menu-item-card";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useApi } from "@/hooks/use-api";
import { menuCategories, type MenuPage } from "@/lib/types";

/** Filters live in the URL, so results survive reloads and can be shared. */
export default function BrowseMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") ?? "");

  const query = params.toString();
  const menu = useApi<MenuPage>(`/api/menu-items?${query}`, { auth: false });
  const locations = useApi<string[]>("/api/menu-items/locations", { auth: false });

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params);
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    router.replace(`${pathname}?${next}`, { scroll: false });
  }

  // Wait for a pause in typing before searching.
  useEffect(() => {
    if (search.trim() === (params.get("search") ?? "")) return;
    const timer = setTimeout(() => update({ search: search.trim() }), 350);
    return () => clearTimeout(timer);
  });

  const filtered = query.length > 0;
  const page = menu.data?.page ?? 1;

  return (
    <div className="space-y-8">
      <div className="grid gap-3 rounded-3xl border border-border/70 bg-card/95 p-5 shadow-xl shadow-primary/10 backdrop-blur sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="relative block">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, restaurant or description"
            aria-label="Search menu items"
            className="h-10 pl-9"
          />
        </label>
        <NativeSelect className="w-full" aria-label="Category" value={params.get("category") ?? ""} onChange={(e) => update({ category: e.target.value })}>
          <NativeSelectOption value="">All categories</NativeSelectOption>
          {menuCategories.map((category) => (
            <NativeSelectOption key={category} value={category}>{category}</NativeSelectOption>
          ))}
        </NativeSelect>
        <NativeSelect className="w-full" aria-label="Location" value={params.get("location") ?? ""} onChange={(e) => update({ location: e.target.value })}>
          <NativeSelectOption value="">All locations</NativeSelectOption>
          {locations.data?.map((location) => (
            <NativeSelectOption key={location} value={location}>{location}</NativeSelectOption>
          ))}
        </NativeSelect>
        <NativeSelect className="w-full" aria-label="Sort by" value={params.get("sort") ?? ""} onChange={(e) => update({ sort: e.target.value })}>
          <NativeSelectOption value="">Newest first</NativeSelectOption>
          <NativeSelectOption value="price_asc">Price: low to high</NativeSelectOption>
          <NativeSelectOption value="price_desc">Price: high to low</NativeSelectOption>
        </NativeSelect>
        {(["minPrice", "maxPrice"] as const).map((key) => (
          <Input
            key={key}
            type="number"
            min="0"
            className="h-10"
            aria-label={key === "minPrice" ? "Minimum price" : "Maximum price"}
            placeholder={key === "minPrice" ? "Min price (৳)" : "Max price (৳)"}
            defaultValue={params.get(key) ?? ""}
            onBlur={(e) => update({ [key]: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && update({ [key]: e.currentTarget.value })}
          />
        ))}
      </div>

      {menu.loading ? (
        <CardGridSkeleton />
      ) : menu.error ? (
        <ErrorState message={menu.error} onRetry={menu.reload} />
      ) : !menu.data?.items.length ? (
        <EmptyState
          title="No dishes found"
          description={filtered ? "Try a different search or filter." : "Approved dishes will appear here soon."}
          action={filtered ? (
            <Button variant="outline" onClick={() => { setSearch(""); router.replace(pathname); }}>
              Clear filters
            </Button>
          ) : undefined}
        />
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{menu.data.total} dishes found</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {menu.data.items.map((item, index) => (
              <div key={item.id} className="animate-page-in" style={{ animationDelay: `${(index % 8) * 60}ms` }}>
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
          {menu.data.pages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-4">
              <Button variant="outline" disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>
                <ChevronLeft aria-hidden="true" /> Previous
              </Button>
              <span className="text-sm text-muted-foreground">Page {page} of {menu.data.pages}</span>
              <Button variant="outline" disabled={page >= menu.data.pages} onClick={() => update({ page: String(page + 1) })}>
                Next <ChevronRight aria-hidden="true" />
              </Button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

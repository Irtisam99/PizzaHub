"use client";

import Link from "next/link";
import Reveal from "@/components/home/reveal";
import MenuItemCard from "@/components/shared/menu-item-card";
import SectionHeading from "@/components/shared/section-heading";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/shared/states";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import type { MenuItem } from "@/lib/types";

export default function Featured() {
  const { data, error, loading, reload } = useApi<MenuItem[]>("/api/menu-items/featured", {
    auth: false,
  });

  return (
    <section aria-labelledby="featured-title" className="border-t border-border/70 bg-card py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="featured-title"
          eyebrow="Fresh out of the oven"
          title="Featured Menu Items"
          description="Popular picks from local kitchens, with Premium restaurants up front."
        />
        <div className="mt-10">
          {loading ? (
            <CardGridSkeleton count={4} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : data?.length ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {data.map((item, index) => (
                  <Reveal key={item.id} delay={(index % 4) * 0.06} className="h-full">
                    <MenuItemCard item={item} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link href="/browse-menu" className={buttonVariants({ size: "lg" })}>
                  See the full menu
                </Link>
              </div>
            </>
          ) : (
            <EmptyState title="The menu is warming up" description="Approved dishes will appear here soon." />
          )}
        </div>
      </div>
    </section>
  );
}

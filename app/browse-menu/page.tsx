import type { Metadata } from "next";
import { Suspense } from "react";
import BrowseMenu from "@/components/menu/browse-menu";
import SectionHeading from "@/components/shared/section-heading";
import { CardGridSkeleton } from "@/components/shared/states";

export const metadata: Metadata = {
  title: "Browse Menu | PizzaHub",
  description: "Search pizzas, sides and drinks from local restaurants.",
};

export default function BrowseMenuPage() {
  return (
    <main>
      <div className="relative overflow-hidden border-b border-border/60 bg-gradient-to-br from-accent/70 via-background to-secondary/60 px-4 pt-14 pb-24 sm:px-6">
        <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 animate-spin-slow rounded-full border-2 border-dashed border-primary/25" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-16 size-60 animate-glow rounded-full bg-chart-2/25 blur-3xl" />
        <SectionHeading
        as="h1"
        eyebrow="Find your next slice"
        title="Browse Menu"
        description="Search, filter and sort dishes from restaurants near you."
      />
      </div>
      {/* The filter card overlaps the header. */}
      <div className="relative mx-auto -mt-12 max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Suspense fallback={<CardGridSkeleton />}>
        <BrowseMenu />
      </Suspense>
      </div>
    </main>
  );
}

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
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Find your next slice"
        title="Browse Menu"
        description="Search, filter and sort dishes from restaurants near you."
      />
      <Suspense fallback={<CardGridSkeleton />}>
        <BrowseMenu />
      </Suspense>
    </main>
  );
}

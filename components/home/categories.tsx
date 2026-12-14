import Link from "next/link";
import { ArrowRight, Beef, ChefHat, CupSoda, Pizza, Salad, Sandwich } from "lucide-react";
import Reveal from "@/components/home/reveal";
import SectionHeading from "@/components/shared/section-heading";
import { menuCategories, type MenuCategory } from "@/lib/types";

const icons: Record<MenuCategory, typeof Pizza> = {
  "Classic Pizzas": Pizza,
  "Vegetarian Pizzas": Salad,
  "Meat Lovers": Beef,
  "Specialty / Gourmet Pizzas": ChefHat,
  "Sides & Appetizers": Sandwich,
  "Beverages & Desserts": CupSoda,
};

export default function Categories() {
  return (
    <section aria-labelledby="categories-title" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="categories-title"
            eyebrow="Pick your craving"
            title="Pizza Categories"
            description="Jump straight to the kind of food you are in the mood for."
          />
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {menuCategories.map((category, index) => {
            const Icon = icons[category];
            return (
              <li key={category}>
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <Link
                    href={`/browse-menu?category=${encodeURIComponent(category)}`}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="flex-1 font-semibold">{category}</span>
                    <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

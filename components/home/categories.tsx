import Link from "next/link";
import { ArrowRight, Beef, ChefHat, CupSoda, Pizza, Salad, Sandwich } from "lucide-react";
import Reveal from "@/components/home/reveal";
import SectionHeading from "@/components/shared/section-heading";
import { menuCategories, type MenuCategory } from "@/lib/types";

const tints = [
  "from-red-500 to-orange-400",
  "from-emerald-500 to-lime-500",
  "from-rose-600 to-red-500",
  "from-amber-500 to-orange-500",
  "from-orange-500 to-amber-400",
  "from-pink-500 to-rose-400",
];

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
    <section aria-labelledby="categories-title" className="py-20 lg:py-28">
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
                    className="group relative flex h-full items-center gap-4 overflow-hidden rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
                  >
                    <span className={`flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tints[index]}`}>
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <span className="flex-1 text-lg font-semibold">{category}</span>
                    <Icon aria-hidden="true" className="pointer-events-none absolute -right-5 -bottom-6 size-28 text-primary/5 transition-transform duration-500 group-hover:rotate-12" />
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

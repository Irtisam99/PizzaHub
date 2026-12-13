import { ArrowRight, MapPin, Pizza, Truck } from "lucide-react";
import Reveal from "@/components/home/reveal";

const steps = [
  {
    icon: MapPin,
    title: "Find a local spot",
    description: "Explore neighborhood pizzerias and their menus.",
  },
  {
    icon: Pizza,
    title: "Choose your favorites",
    description: "Pick the pizza, sides, and drinks you’re craving.",
  },
  {
    icon: Truck,
    title: "Enjoy it at home",
    description: "Place your order and get ready for a delicious meal.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="border-t border-border/70 bg-card py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:px-8">
        <Reveal className="max-w-xl">
          <p className="inline-flex rounded-full bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground">
            Easy as 1, 2, 3
          </p>
          <h2
            id="how-it-works-title"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            How PizzaHub Works
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Your next pizza night is just a few simple steps away.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="grid gap-4 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="rounded-2xl border border-border/70 bg-background p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {index < steps.length - 1 && (
                    <ArrowRight
                      className="hidden size-4 text-primary/60 sm:block"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-xs font-bold tracking-[0.16em] text-primary">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

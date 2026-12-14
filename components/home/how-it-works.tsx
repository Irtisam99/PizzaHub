import { MapPin, Pizza, Truck } from "lucide-react";
import Reveal from "@/components/home/reveal";
import SectionHeading from "@/components/shared/section-heading";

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
      className="scroll-mt-20 border-y border-border/60 bg-card/60 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="how-it-works-title"
            eyebrow="Easy as 1, 2, 3"
            title="How PizzaHub Works"
            description="Your next pizza night is just a few simple steps away."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3">
          {/* Dashed line joining the three steps on wide screens. */}
          <li aria-hidden="true" className="absolute top-10 right-[16%] left-[16%] hidden border-t-2 border-dashed border-primary/30 md:block" />
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="relative">
              <Reveal delay={index * 0.15} className="group text-center">
                <span className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-card text-primary shadow-lg ring-1 ring-border transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-8" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-chart-2 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

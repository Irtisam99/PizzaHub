import { Heart, MapPin, Search } from "lucide-react";
import Reveal from "@/components/home/reveal";
import SectionHeading from "@/components/shared/section-heading";

const benefits = [
  {
    icon: MapPin,
    title: "Discover local favorites",
    description:
      "Explore neighborhood pizzerias and find a new favorite close to home.",
  },
  {
    icon: Search,
    title: "Menus made easy to explore",
    description:
      "Compare pizzas, sides, and drinks in one place before you decide.",
  },
  {
    icon: Heart,
    title: "Something for every craving",
    description:
      "From classic pies to vegetarian and specialty picks, find what sounds good.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="why-choose-title"
            eyebrow="Why locals choose us"
            title="Why Choose PizzaHub?"
            description="Great pizza starts with great local choices. PizzaHub makes it easy to discover nearby spots and find a meal you’ll love."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

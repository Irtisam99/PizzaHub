import { Heart, MapPin, Search } from "lucide-react";
import Reveal from "@/components/home/reveal";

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
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground">
            Why locals choose us
          </p>
          <h2
            id="why-choose-title"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Why Choose PizzaHub?
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Great pizza starts with great local choices. PizzaHub makes it easy
            to discover nearby spots and find a meal you’ll love.
          </p>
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

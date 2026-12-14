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
      className="py-20 lg:py-28"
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

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border/70 bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-chart-2 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-accent text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-foreground">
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

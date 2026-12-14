"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Leaf, MapPin, Sparkles, Wallet } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";
import { buttonVariants } from "@/components/ui/button";

const stagger: Variants = { show: { transition: { staggerChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const perks = [
  { icon: MapPin, label: "Local kitchens" },
  { icon: Wallet, label: "Pay on delivery" },
  { icon: Clock, label: "Pick your date" },
];

function FloatingChip({ className, delay, children }: { className: string; delay: string; children: React.ReactNode }) {
  return (
    <div
      className={`absolute z-20 flex animate-float items-center gap-2.5 rounded-2xl border border-border/60 bg-card/90 px-3.5 py-2.5 shadow-xl backdrop-blur ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

export default function Banner() {
  return (
    <section aria-labelledby="home-banner-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-24 size-96 animate-glow rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 size-[28rem] animate-glow rounded-full bg-chart-2/20 blur-3xl [animation-delay:3s]" />

      <MotionConfig reducedMotion="user">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-12">
          <motion.div initial="hidden" animate="show" variants={stagger} className="min-w-0 text-center lg:text-left">
            <motion.p variants={rise} className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
              <Sparkles className="size-4 text-primary" aria-hidden="true" />
              Fresh from local pizzerias
            </motion.p>

            <motion.h1 variants={rise} id="home-banner-title" className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance min-[420px]:text-5xl sm:text-6xl lg:text-5xl xl:text-6xl">
              Hot &amp; Fresh Pizza
              <span className="block bg-gradient-to-r from-primary via-primary to-chart-2 bg-clip-text pb-2 text-transparent">
                Delivered to Your Door
              </span>
            </motion.h1>

            <motion.p variants={rise} className="mx-auto mt-5 max-w-xl text-lg leading-8 text-muted-foreground lg:mx-0">
              Find your next favorite from neighborhood pizza spots and enjoy a delicious meal delivered fresh.
            </motion.p>

            <motion.div variants={rise} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/browse-menu" className={buttonVariants({ size: "lg", className: "group px-8" })}>
                Explore Pizza Menu
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href="#how-it-works" className={buttonVariants({ size: "lg", variant: "outline", className: "px-8" })}>
                How it works
              </a>
            </motion.div>

            <motion.ul variants={rise} className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 lg:justify-start">
              {perks.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm font-semibold">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-card text-primary shadow-sm ring-1 ring-border">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto flex aspect-square w-full max-w-[36rem] items-center justify-center"
          >
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-gradient-to-br from-accent via-card to-secondary shadow-inner" />
            <div aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-primary/25" />
            <Image
              src="/pizza-hero.svg"
              alt="Fresh pepperoni pizza with melted cheese, basil, and a golden crust"
              width={640}
              height={540}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1023px) 90vw, 44vw"
              className="relative z-10 h-auto w-[94%] animate-float object-contain drop-shadow-[0_30px_40px_rgba(45,36,31,0.25)]"
            />
            <FloatingChip className="top-[10%] left-0" delay="-2s">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Leaf className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold">Veggie picks</span>
            </FloatingChip>
            <FloatingChip className="right-0 bottom-[10%]" delay="-4s">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Good food, made easy</p>
                <p className="text-sm font-bold">Your next slice awaits</p>
              </div>
            </FloatingChip>
          </motion.div>
        </div>
      </MotionConfig>
    </section>
  );
}

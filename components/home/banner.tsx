"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export default function Banner() {
  return (
    <section
      aria-labelledby="home-banner-title"
      className="relative overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <MotionConfig reducedMotion="user">
          <div className="relative grid grid-cols-1 overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-sm lg:min-h-[560px] lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative z-10 flex min-w-0 flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16"
            >
              <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                Fresh from local pizzerias
              </p>

              <h1
                id="home-banner-title"
                className="mt-6 w-full max-w-2xl text-4xl leading-[1.08] font-bold tracking-tight text-foreground sm:text-5xl xl:text-[3.125rem]"
              >
                <span className="block">Hot &amp; Fresh Pizza</span>
                <span className="mt-1 block text-primary">
                  Delivered to Your Door
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Find your next favorite from neighborhood pizza spots and enjoy
                a delicious meal delivered fresh.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  href="/browse-menu"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 rounded-full px-6 text-base shadow-sm shadow-primary/20"
                  )}
                >
                  Explore Pizza Menu
                  <ArrowRight className="ml-1 size-4" aria-hidden="true" />
                </Link>
                <span className="text-sm font-medium text-muted-foreground">
                  A local favorite is just a click away.
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative flex min-w-0 min-h-[310px] items-center justify-center overflow-hidden bg-gradient-to-br from-accent/70 via-background to-secondary/60 px-5 py-8 sm:min-h-[390px] lg:min-h-full"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border-[32px] border-primary/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-8 size-3 rounded-full bg-primary/30"
              />
              <Image
                src="/pizza-hero.svg"
                alt="Fresh pepperoni pizza with melted cheese, basil, and a golden crust"
                width={640}
                height={540}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="relative z-10 h-auto w-full max-w-[540px] object-contain drop-shadow-[0_24px_36px_rgba(45,36,31,0.18)]"
              />
              <div className="absolute right-4 bottom-5 z-20 rounded-2xl border border-border/70 bg-card/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:right-8 sm:bottom-8">
                <p className="text-xs font-medium text-muted-foreground">
                  Good food, made easy
                </p>
                <p className="mt-0.5 text-sm font-bold text-foreground">
                  Your next slice awaits
                </p>
              </div>
            </motion.div>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Pizza, Store } from "lucide-react";
import Reveal from "@/components/home/reveal";
import { buttonVariants } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#b83227] via-[#a42c22] to-[#2d241f] px-6 py-14 text-center text-white shadow-2xl shadow-primary/25 sm:px-12 sm:py-20">
          <Pizza aria-hidden="true" className="absolute -top-10 -left-10 size-52 animate-spin-slow text-white/10" />
          <Pizza aria-hidden="true" className="absolute -right-12 -bottom-16 size-72 animate-spin-slow text-white/10" />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              Hungry now, or cooking for the neighborhood?
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/85">
              Order from a local kitchen, or put your own menu in front of new customers.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/browse-menu" className={buttonVariants({ size: "lg", variant: "outline", className: "border-transparent bg-white px-8 text-[#b83227] hover:bg-amber-50 hover:text-[#b83227] dark:bg-white dark:hover:bg-amber-50" })}>
                Order a pizza <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/sign-up" className={buttonVariants({ size: "lg", variant: "outline", className: "border-white/50 bg-transparent px-8 text-white hover:bg-white/15 hover:text-white dark:border-white/50 dark:bg-transparent" })}>
                <Store className="size-4" aria-hidden="true" /> List your restaurant
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

import Link from "next/link";
import { Pizza } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <Pizza className="mx-auto size-14 text-primary" aria-hidden="true" />
      <p className="mt-4 text-sm font-semibold tracking-widest text-primary uppercase">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">This slice is missing</h1>
      <p className="mt-4 leading-7 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link href="/" className={buttonVariants({ size: "lg", className: "mt-8" })}>Back home</Link>
    </main>
  );
}

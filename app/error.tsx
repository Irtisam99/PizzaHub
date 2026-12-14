"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-4 leading-7 text-muted-foreground">We could not load this page. Please try again.</p>
      <Button size="lg" className="mt-8" onClick={() => retry()}>Try again</Button>
    </main>
  );
}

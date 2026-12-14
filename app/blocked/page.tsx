import type { Metadata } from "next";

export const metadata: Metadata = { title: "Account blocked | PizzaHub" };

export default function BlockedPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Your account is blocked</h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        You cannot use protected features right now. Contact pizzahub@gmail.com if you think this is
        a mistake.
      </p>
    </main>
  );
}

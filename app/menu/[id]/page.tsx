import type { Metadata } from "next";
import ItemDetails from "@/components/menu/item-details";
import { requireUser } from "@/lib/session";
import type { Role } from "@/lib/types";

export const metadata: Metadata = { title: "Item details | PizzaHub" };

export default async function ItemPage({ params }: PageProps<"/menu/[id]">) {
  const { id } = await params;
  const user = await requireUser(`/menu/${id}`);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ItemDetails itemId={id} userId={user.id} role={(user.role ?? "customer") as Role} />
    </main>
  );
}

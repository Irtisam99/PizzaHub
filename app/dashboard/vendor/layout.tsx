import type { ReactNode } from "react";
import { requireRole } from "@/lib/session";

export default async function VendorLayout({ children }: { children: ReactNode }) {
  await requireRole("vendor");
  return children;
}

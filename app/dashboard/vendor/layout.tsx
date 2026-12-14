import type { ReactNode } from "react";
import { VendorDashboardProvider } from "@/components/dashboard/vendor-data";
import { requireRole } from "@/lib/session";

export default async function VendorLayout({ children }: { children: ReactNode }) {
  await requireRole("vendor");
  return <VendorDashboardProvider>{children}</VendorDashboardProvider>;
}

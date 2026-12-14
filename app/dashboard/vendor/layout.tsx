import type { ReactNode } from "react";
import { VendorDashboardProvider } from "@/components/dashboard/vendor-data";

export default function VendorLayout({ children }: { children: ReactNode }) {
  return <VendorDashboardProvider>{children}</VendorDashboardProvider>;
}

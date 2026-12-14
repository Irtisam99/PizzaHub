import type { Metadata } from "next";
import { VendorPageHeading } from "@/components/dashboard/vendor-ui";
import { requireUser } from "@/lib/session";
import ProfileForm from "./profile-form";

export const metadata: Metadata = { title: "Profile Settings | PizzaHub" };

export default async function ProfilePage() {
  const user = await requireUser("/dashboard/profile");

  return (
    <main className="mx-auto w-full max-w-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <VendorPageHeading eyebrow="Your account" title="Profile settings" description="Update how you appear on PizzaHub." />
      <ProfileForm
        profile={{
          name: user.name,
          email: user.email,
          image: user.image ?? "",
          businessName: user.businessName ?? "",
          role: user.role ?? "customer",
        }}
      />
    </main>
  );
}

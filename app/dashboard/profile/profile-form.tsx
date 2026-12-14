"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { initials } from "@/lib/format";

type Profile = { name: string; email: string; image: string; businessName: string; role: string };

export default function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [form, setForm] = useState(profile);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = form.name.trim();
    const image = form.image.trim();
    if (!name) return toast.add({ title: "Name is required", type: "error" });
    if (image && !/^https:\/\/\S+$/i.test(image)) {
      return toast.add({ title: "Use an https image URL", type: "error" });
    }

    setSaving(true);
    const { error } = await authClient.updateUser({
      name,
      image: image || null,
      ...(profile.role === "vendor" ? { businessName: form.businessName.trim() } : {}),
    });
    setSaving(false);

    if (error) {
      return toast.add({ title: "Profile not updated", description: error.message, type: "error" });
    }
    toast.add({ title: "Profile updated", type: "success" });
    router.refresh();
  }

  const field = (key: "name" | "image" | "businessName") => ({
    id: key,
    value: form[key],
    onChange: (event: { target: { value: string } }) => setForm((c) => ({ ...c, [key]: event.target.value })),
    className: "h-10",
  });

  return (
    <Card className="border-border/70 shadow-none">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar className="size-16">
          <AvatarImage src={form.image || undefined} alt="" />
          <AvatarFallback>{initials(form.name || "?")}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle>{profile.name}</CardTitle>
          <CardDescription className="capitalize">{profile.role} account</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input {...field("name")} required maxLength={80} />
          </div>
          {profile.role === "vendor" && (
            <div className="space-y-2">
              <Label htmlFor="businessName">Restaurant name</Label>
              <Input {...field("businessName")} maxLength={80} placeholder="Shown to customers on your menu" />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="image">Profile image URL (optional)</Label>
            <Input {...field("image")} type="url" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled className="h-10" />
          </div>
          <Button type="submit" disabled={saving}>
            {saving && <Spinner />}
            {saving ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

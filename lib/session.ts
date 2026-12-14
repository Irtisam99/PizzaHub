import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, ensureDatabase } from "@/lib/auth";
import type { Role } from "@/lib/types";

export async function getUser() {
  await ensureDatabase();
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
}

/** Protects a route on the server, so reloading a private page keeps the user signed in. */
export async function requireUser(returnTo: string) {
  const user = await getUser();
  if (!user) redirect(`/sign-in?redirect=${encodeURIComponent(returnTo)}`);
  if (user.isBlocked) redirect("/blocked");
  return user;
}

export async function requireRole(role: Role) {
  const user = await requireUser(`/dashboard/${role}`);
  if (user.role !== role) redirect("/dashboard");
  return user;
}

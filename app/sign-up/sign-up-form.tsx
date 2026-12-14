"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, Pizza, Store, UserRound } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/components/ui/spinner";

type AccountRole = "customer" | "vendor";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(title: string, description: string) {
  toast.add({ title, description, type: "error" });
}

export default function SignUpForm() {
  const [accountRole, setAccountRole] = useState<AccountRole>("customer");
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const profileImage = String(formData.get("profileImage") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (!name) {
      showError("Full name required", "Enter your full name.");
      return;
    }

    if (!isValidEmail(email)) {
      showError("Check your email", "Enter a valid email address.");
      return;
    }

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      showError(
        "Choose a stronger password",
        "Use at least 6 characters, including an uppercase and a lowercase letter.",
      );
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match", "Enter the same password in both fields.");
      return;
    }

    if (profileImage && !/^https?:\/\/\S+$/i.test(profileImage)) {
      showError("Check the profile image URL", "Use a valid http or https image URL.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: profileImage || undefined,
        // The role picker sits above both sign-up options, outside the form.
        role: accountRole,
      });

      if (error) {
        showError(
          "Could not create your account",
          error.message ?? "Please check your details and try again.",
        );
        return;
      }

      toast.add({
        title: "Account created successfully",
        type: "success",
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      showError(
        "Could not create your account",
        "We could not reach the authentication service. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

const handleGoogleSignUp = async () => {
  // Read on the server when Google redirects back and the account is created.
  document.cookie = `ph_signup_role=${accountRole}; path=/; max-age=600; samesite=lax`;
  const { error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: "/dashboard",
    errorCallbackURL: "/sign-up",
  });

  if (error) {
    toast.add({
      title: error.message || "Google login failed",
      type: "error",
    });
  }
};

  return (
    <main className="flex items-center justify-center bg-background px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-primary/15 md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#2d241f] via-[#3d231d] to-[#8f2a21] p-10 text-[#fff8f0] md:flex md:flex-col md:justify-between lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border-[40px] border-[#fff8f0]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full border-[40px] border-[#fff8f0]/10"
          />
          <Image
            src="/pizza-hero.svg"
            alt=""
            width={300}
            height={253}
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 bottom-14 w-64 animate-float opacity-45"
          />
          <div className="relative flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Pizza className="size-7" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              PizzaHub
            </span>
          </div>
          <div className="relative space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#fff8f0]/75">
              A slice of something good
            </p>
            <h2 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
              Good pizza brings people together.
            </h2>
            <p className="max-w-sm text-base leading-7 text-[#fff8f0]/75">
              Find a new neighborhood favorite or bring your restaurant to
              PizzaHub.
            </p>
          </div>
          <p className="relative text-sm text-[#fff8f0]/60">
            Made for good food and good company.
          </p>
        </aside>

        <section className="flex items-center px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="mx-auto w-full max-w-md space-y-7">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Join PizzaHub
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Create your account
              </h1>
              <p className="text-sm leading-6 text-muted-foreground">
                Choose how you’d like to use PizzaHub.
              </p>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">Account role</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    checked={accountRole === "customer"}
                    onChange={() => setAccountRole("customer")}
                    className="mt-1 accent-primary"
                  />
                  <span className="flex gap-2">
                    <UserRound
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-semibold">
                        Customer
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        Find and order local favorites.
                      </span>
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input
                    type="radio"
                    name="role"
                    value="vendor"
                    checked={accountRole === "vendor"}
                    onChange={() => setAccountRole("vendor")}
                    className="mt-1 accent-primary"
                  />
                  <span className="flex gap-2">
                    <Store
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-semibold">
                        Restaurant owner
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        Share your menu and manage orders.
                      </span>
                    </span>
                  </span>
                </label>
              </div>
            </fieldset>

            <Button
              onClick={handleGoogleSignUp}
              type="button"
              variant="outline"
              className="h-11 w-full rounded-xl bg-card text-foreground"
            >
              <FcGoogle className="size-5" aria-hidden="true" />
              Continue with Google
            </Button>

            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                or use email
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <form className="space-y-5" noValidate onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  className="h-11 rounded-xl bg-background"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profileImage">Profile image URL (optional)</Label>
                <Input
                  id="profileImage"
                  name="profileImage"
                  type="url"
                  autoComplete="url"
                  placeholder="https://example.com/your-photo.jpg"
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-xl bg-background"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className="h-11 rounded-xl bg-background"
                  minLength={6}
                  required
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  At least 6 characters, with an uppercase and a lowercase letter.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  className="h-11 rounded-xl bg-background"
                  required
                />
              </div>

              <Button type="submit" disabled={submitting} className="h-11 w-full rounded-xl text-sm font-semibold">
                {submitting ? "Creating account..." : "Create account"}
                {submitting ? <Spinner /> : <LockKeyhole className="size-4" aria-hidden="true" />}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

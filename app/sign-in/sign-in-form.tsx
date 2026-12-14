"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, Pizza } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {authClient} from '@/lib/auth-client';
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { getReturnPath } from "@/lib/auth-redirect";
import { Spinner } from "@/components/ui/spinner";

type Feedback = {
  type: "error" | "success";
  message: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


export default function SignInForm() {
  const router = useRouter();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!isValidEmail(email)) {
      setFeedback({ type: "error", message: "Enter a valid email address." });
      return;
    }

    if (!password) {
      setFeedback({ type: "error", message: "Enter your password." });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.add({
          title: "Login failed",
          description: error.message,
          type: "error",
        })
        return;
      }

      toast.add({
        title: "Login successfully",
        type: "success",
      });
      router.push(getReturnPath(window.location.search));
      router.refresh();
    } catch {
      toast.add({
        title: "Login failed",
        description: "We could not reach the authentication service. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }
  const handleGoogleSignIn = async () => {
  const { error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: getReturnPath(window.location.search),
    errorCallbackURL: "/sign-in",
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
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-primary/15 md:min-h-[560px] md:grid-cols-[0.9fr_1.1fr]">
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
              Welcome back
            </p>
            <h2 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
              Your next favorite slice is waiting.
            </h2>
            <p className="max-w-sm text-base leading-7 text-[#fff8f0]/75">
              Sign in to discover neighborhood restaurants and follow your
              orders.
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
                PizzaHub account
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Sign in
              </h1>
              <p className="text-sm leading-6 text-muted-foreground">
                Welcome back. Enter your details to continue.
              </p>
            </div>

            <Button
              onClick={handleGoogleSignIn}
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
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <LockKeyhole
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-11 rounded-xl bg-background"
                  required
                />
              </div>

              {feedback && (
                <p
                  className={
                    feedback.type === "error"
                      ? "text-sm text-destructive"
                      : "text-sm text-muted-foreground"
                  }
                  role={feedback.type === "error" ? "alert" : "status"}
                >
                  {feedback.message}
                </p>
              )}

              <Button type="submit" disabled={submitting} className="h-11 w-full rounded-xl text-sm font-semibold">
                {submitting ? "Signing in..." : "Sign in"}
                {submitting ? <Spinner /> : <LockKeyhole className="size-4" aria-hidden="true" />}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
              New to PizzaHub?{" "}
              <Link
                href="/sign-up"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

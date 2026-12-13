import type { Metadata } from "next";
import SignUpForm from "./sign-up-form";

export const metadata: Metadata = {
  title: "Create an Account | PizzaHub",
  description: "Join PizzaHub as a customer or restaurant vendor.",
};

export default function SignUpPage() {
  return <SignUpForm />;
}

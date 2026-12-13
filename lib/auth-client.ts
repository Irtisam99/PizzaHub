import { createAuthClient } from "better-auth/react";
import { auth } from "@/lib/auth";
import { inferAdditionalFields } from "better-auth/client/plugins"


export const authClient = createAuthClient({
  baseURL: process.env.BETTER_AUTH_URL as string,
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = authClient

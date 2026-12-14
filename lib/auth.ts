import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URI as string);
const db = client.db(process.env.DB_NAME || "pizzahubdb");

/**
 * Call before touching the database. If a first connection attempt fails, the driver
 * stays closed until connect() is called again, so a serverless instance would keep
 * failing. This is a no-op while the connection is healthy.
 */
export async function ensureDatabase() {
  await client.connect();
}

/** Remembers the role picked on the sign-up page while the user is away at Google. */
const SIGNUP_ROLE_COOKIE = "ph_signup_role";

// Fields a person must never change through their own profile.
const PROTECTED_FIELDS = [
  "role",
  "isBlocked",
  "subscriptionPlan",
  "subscriptionExpiresAt",
];

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: false,
        defaultValue: "customer",
        input: true,
      },
      businessName: { type: "string", required: false, input: true },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      subscriptionPlan: { type: "string", required: false, defaultValue: "free", input: false },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const password = String(ctx.body?.password ?? "");
        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
          throw new APIError("BAD_REQUEST", {
            message: "Password needs an uppercase and a lowercase letter.",
          });
        }
      }
      if (ctx.path === "/update-user") {
        if (PROTECTED_FIELDS.some((field) => field in (ctx.body ?? {}))) {
          throw new APIError("FORBIDDEN", { message: "That field cannot be changed." });
        }
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        // Public registration can only ever create customers or vendors.
        before: async (user, ctx) => {
          if (user.role === "admin") {
            throw new APIError("FORBIDDEN", { message: "Admin accounts cannot be registered." });
          }
          const picked = ctx?.path?.startsWith("/callback")
            ? ctx.getCookie(SIGNUP_ROLE_COOKIE)
            : user.role;
          return { data: { ...user, role: picked === "vendor" ? "vendor" : "customer" } };
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          const user = await db.collection("user").findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBlocked) {
            throw new APIError("FORBIDDEN", { message: "Your account has been blocked." });
          }
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "1h",
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
  ],
  database: mongodbAdapter(db, {
    client,
  }),
});

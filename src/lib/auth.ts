import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "./prisma"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  // ── Email + Password ─────────────────────────────
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // set true in prod
  },

  // ── OAuth Providers (add as needed) ──────────────
  socialProviders: {
    github: {
      clientId:     process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  // ── Session config ───────────────────────────────
  session: {
    expiresIn:          60 * 60 * 24 * 7, // 7 days
    updateAge:          60 * 60 * 24,    // refresh daily
    cookieCache: {
      enabled:   true,
      maxAge:    60 * 5,                // 5 min cache
    },
  },

  trustedOrigins: [process.env.BETTER_AUTH_URL!],
})
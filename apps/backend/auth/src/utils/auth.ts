import "dotenv/config";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { jwt } from "better-auth/plugins";

import { db } from "../db";
import { schema } from "../db/schema";

// important jwt
const jwtPlugin = jwt();

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),

  trustedOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://192.168.1.52:3000",
    "http://192.168.1.52:8081",
  ],

  emailAndPassword: {
    enabled: true,
  },

  plugins: [jwtPlugin],
});
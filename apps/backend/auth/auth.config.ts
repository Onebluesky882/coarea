import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { jwt } from "better-auth/plugins";
import { db } from "./src/db";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
	}),

	emailAndPassword: {
		enabled: true,
	},

	   plugins: [
        jwt({
            jwt: {
                audience: "http://192.168.1.52:3000",
								expirationTime: "7d",
            },
        }),
    ],
});

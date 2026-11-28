import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
	baseURL: "http://192.168.1.52:3000", // Base URL of your Better Auth backend.
	plugins: [
		expoClient({
			scheme: "kemago",
			storagePrefix: "kemago",
			storage: SecureStore,
		}),
	],
});

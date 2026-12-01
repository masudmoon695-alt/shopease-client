import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000",
  fetchOptions: {
    credentials: "include",
  },
  emailAndPassword: {},
});

export async function getSession() {
  const data = await authClient.getSession();
  return data.data;
}

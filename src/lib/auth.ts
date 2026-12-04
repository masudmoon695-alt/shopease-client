import { createAuthClient } from "better-auth/react";
import type { User } from "@/lib/api/types";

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

export function useSession() {
  return authClient.useSession();
}

export function useUser(): { user: User | null; isPending: boolean } {
  const { data: session, isPending } = useSession();
  const user = (session?.user as User | undefined) ?? null;
  return { user, isPending };
}

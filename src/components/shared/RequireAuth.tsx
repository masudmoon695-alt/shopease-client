"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { authClient } from "@/lib/auth";
import type { User } from "@/lib/api/types";

interface RequireAuthOptions {
  requiredRole?: User["role"];
  children: React.ReactNode;
}

export function RequireAuth({ requiredRole, children }: RequireAuthOptions) {
  const router = useRouter();
  const { data: session, isPending } = useQuery({
    queryKey: ["auth", "session"],
    queryFn: async () => (await authClient.getSession()).data,
  });

  useEffect(() => {
    if (isPending) return;
    const user = (session?.user ?? null) as User | null;
    if (!user) {
      const target = `/login?next=${encodeURIComponent(window.location.pathname)}`;
      router.replace(target);
      return;
    }
    if (requiredRole && user.role !== requiredRole) {
      router.replace(user.role === "admin" ? "/admin" : "/account");
    }
  }, [session, isPending, requiredRole, router]);

  if (isPending) {
    return (
      <div className="min-h-dvh bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  const user = (session?.user ?? null) as User | null;
  if (!user) return null;
  if (requiredRole && user.role !== requiredRole) return null;

  return <>{children}</>;
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { authClient } from "@/lib/auth";
import { apiFetch } from "@/lib/api/client";
import type { User } from "@/lib/api/types";
import { loginSchema, type LoginValues } from "@/lib/schemas/auth";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    setLoading(true);
    try {
      await apiFetch("/auth/sign-in/email", {
        method: "POST",
        body: { email: values.email, password: values.password, rememberMe: true },
      });
      const session = await authClient.getSession();
      const user = (session.data?.user ?? null) as User | null;
      toast.success("Welcome back to ShopEase");
      if (user?.role === "seller") router.push("/seller");
      else if (user?.role === "admin") router.push("/admin");
      else router.push("/account");
    } catch (error) {
      const message =
        (error as { message?: string })?.message ?? "Unable to sign in. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    try {
      await apiFetch("/auth/sign-in/social", {
        method: "POST",
        body: { provider: "google" },
      });
    } catch {
      toast.error("Google sign-in is unavailable right now.");
    }
  };

  return (
    <div className="grid min-h-dvh grid-cols-1 md:grid-cols-2">
      <AuthBrandPanel />
      <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 md:col-start-2 md:flex md:w-1/2 md:min-h-0 md:px-16">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-text-muted">Sign in to shop genuine PC parts and laptops.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email ? <p className="text-sm text-danger">{errors.email.message}</p> : null}
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">Password</label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              {errors.password ? <p className="text-sm text-danger">{errors.password.message}</p> : null}
            </div>
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-text-muted">
                <input type="checkbox" className="size-4 rounded border-border" defaultChecked /> Remember me
              </label>
              <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : null}
              Sign in
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs text-text-muted">OR</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button type="button" variant="outline" size="lg" className="w-full" onClick={google}>
            Continue with Google
          </Button>

          <p className="mt-8 text-center text-sm text-text-muted">
            New to ShopEase?{" "}
            <Link href="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

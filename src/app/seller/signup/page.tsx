"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { apiFetch } from "@/lib/api/client";
import { sellerSignupSchema, type SellerSignupValues } from "@/lib/schemas/auth";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SellerSignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerSignupValues>({
    resolver: zodResolver(sellerSignupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      shopName: "",
      shopDescription: "",
      division: "",
      district: "",
      tradeLicence: "",
      nid: "",
      agree: false,
    },
  });

  const onSubmit = async (values: SellerSignupValues) => {
    setLoading(true);
    try {
      await apiFetch("/auth/sign-up/email", {
        method: "POST",
        body: {
          name: values.name,
          email: values.email,
          password: values.password,
          phone: values.phone,
        },
      });
      await apiFetch("/auth/sign-in/email", {
        method: "POST",
        body: { email: values.email, password: values.password, rememberMe: true },
      });
      await apiFetch("/seller/apply", {
        method: "POST",
        body: {
          shopName: values.shopName,
          description: values.shopDescription,
          phone: values.phone,
          address: [values.tradeLicence, values.district].filter(Boolean).join(" "),
          district: values.district,
          division: values.division,
        },
      });
      toast.success("Seller application submitted. Waiting for admin approval.");
      router.push("/seller");
    } catch (error) {
      const apiError = error as { status?: number; message?: string; retryAfter?: number };
      if (apiError.status === 429) {
        const seconds = apiError.retryAfter ?? 60;
        toast.error(`Too many attempts. Try again in ${seconds} seconds.`);
      } else {
        const message = apiError.message ?? "Unable to submit seller application.";
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    try {
      const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
      const result = await apiFetch<{ url: string }>("/auth/sign-in/social", {
        method: "POST",
        body: {
          provider: "google",
          callbackURL: `${appUrl}/seller/signup?social=success`,
          errorCallbackURL: `${appUrl}/seller/signup?error=google_failed`,
          newUserCallbackURL: `${appUrl}/seller/signup?social=new`,
        },
      });
      if (result?.url) {
        window.location.href = result.url;
      }
    } catch {
      toast.error("Google sign-in is unavailable right now.");
    }
  };

  return (
    <div className="grid min-h-dvh grid-cols-1 md:grid-cols-2">
      <AuthBrandPanel accent="seller" />
      <div className="flex min-h-dvh flex-col items-center justify-center overflow-y-auto bg-background px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold tracking-tight">Open your shop</h1>
          <p className="mt-2 text-sm text-text-muted">Sell genuine PC parts and laptops on ShopEase.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Full name</label>
                <Input id="name" autoComplete="name" placeholder="Aarav Rahman" {...register("name")} />
                {errors.name ? <p className="text-sm text-danger">{errors.name.message}</p> : null}
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">Phone (+880)</label>
                <Input id="phone" type="tel" autoComplete="tel" placeholder="01712345678" {...register("phone")} />
                {errors.phone ? <p className="text-sm text-danger">{errors.phone.message}</p> : null}
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
              {errors.email ? <p className="text-sm text-danger">{errors.email.message}</p> : null}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <Input id="password" type="password" autoComplete="new-password" placeholder="Min. 8 characters" {...register("password")} />
              </div>
              <div className="space-y-2">
                <label htmlFor="shopName" className="text-sm font-medium">Shop name</label>
                <Input id="shopName" autoComplete="organization" placeholder="Dhaka PC Hub" {...register("shopName")} />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="shopDescription" className="text-sm font-medium">Shop description</label>
              <Input id="shopDescription" autoComplete="off" placeholder="What do you sell?" {...register("shopDescription")} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label htmlFor="division" className="text-sm font-medium">Division</label>
                <Input id="division" autoComplete="address-level2" placeholder="Dhaka" {...register("division")} />
              </div>
              <div className="space-y-2">
                <label htmlFor="district" className="text-sm font-medium">District</label>
                <Input id="district" autoComplete="address-level2" placeholder="Dhaka" {...register("district")} />
              </div>
            </div>
            <label className="flex items-start gap-2 text-sm text-text-muted">
              <input type="checkbox" className="mt-0.5 size-4 rounded border-border" {...register("agree")} />
              <span>I agree to the seller terms and shop guidelines</span>
            </label>
            {errors.agree ? <p className="text-sm text-danger">{errors.agree.message}</p> : null}

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : null}
              Submit seller application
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
            Already selling?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

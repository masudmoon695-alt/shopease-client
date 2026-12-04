"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { authClient } from "@/lib/auth";
import type { User } from "@/lib/api/types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Camera, Loader2 } from "lucide-react";

export function ProfileView() {
  const queryClient = useQueryClient();
  const { data: user } = useQuery({ queryKey: ["me"], queryFn: () => apiFetch<User>("/me") });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(user.name ?? "");
      setPhone(user.phone ?? "");
      setPhoto(user.image ?? null);
    }
  }, [user]);

  const saveProfile = useMutation({
    mutationFn: async () => {
      await apiFetch("/me", { method: "PATCH", body: { name, phone, image: photo } });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Profile updated.");
    },
    onError: (err: Error) => toast.error(err.message || "Could not update profile."),
  });

  const handlePhoto = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"}/api/uploads/image`, {
        method: "POST",
        credentials: "include",
        body: form,
      });
      const data = (await res.json()) as { url?: string; image?: string };
      const url = data.url ?? data.image;
      if (!url) throw new Error("Upload failed.");
      setPhoto(url);
      toast.success("Photo uploaded. Save to apply.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    try {
      await authClient.changePassword({ currentPassword, newPassword });
      toast.success("Password changed.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not change password.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h1 className="font-display text-2xl font-bold tracking-tight">Profile</h1>
        <div className="mt-6 flex items-center gap-6">
          <div className="relative size-24 overflow-hidden rounded-full bg-surface-2">
            {photo ? <Image src={photo} alt="Profile" width={96} height={96} className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center text-text-muted">No photo</div>}
            <button type="button" onClick={() => fileRef.current?.click()} className="absolute inset-0 flex items-center justify-center bg-foreground/40 text-white opacity-0 transition-opacity hover:opacity-100" aria-label="Upload photo">
              {uploading ? <Loader2 className="size-6 animate-spin" /> : <Camera className="size-6" />}
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handlePhoto(f); }} />
          <div>
            <p className="font-semibold">{user?.name ?? "Your name"}</p>
            <p className="text-sm text-text-muted">{user?.email}</p>
            {user?.role && (
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary-soft text-primary">
                {user.role === "seller" && <span className="relative flex h-4 w-4"><span className="absolute inset-0 flex size-full items-center justify-center bg-emerald-500 rounded-full" /><span className="absolute inset-0 flex size-full items-center justify-center bg-emerald-600 rounded-full" /></span>}
                {user.role === "admin" && <span className="relative flex h-4 w-4"><span className="absolute inset-0 flex size-full items-center justify-center bg-violet-500 rounded-full" /><span className="absolute inset-0 flex size-full items-center justify-center bg-violet-600 rounded-full" /></span>}
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Account
              </span>
            )}
          </div>
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); saveProfile.mutate(); }}>
          <div>
            <label htmlFor="p-name" className="mb-1.5 block text-sm font-medium">Name</label>
            <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="p-phone" className="mb-1.5 block text-sm font-medium">Phone</label>
            <Input id="p-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={saveProfile.isPending}>{saveProfile.isPending ? "Saving..." : "Save changes"}</Button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-display text-xl font-semibold">Change password</h2>
        <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={changePassword}>
          <div className="sm:col-span-2">
            <label htmlFor="cp-current" className="mb-1.5 block text-sm font-medium">Current password</label>
            <Input id="cp-current" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="cp-new" className="mb-1.5 block text-sm font-medium">New password</label>
            <Input id="cp-new" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="cp-confirm" className="mb-1.5 block text-sm font-medium">Confirm new password</label>
            <Input id="cp-confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit">Update password</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

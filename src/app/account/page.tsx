"use client";

import { AccountShell } from "@/components/shared/AccountShell";
import { ImageUploader } from "@/components/ui/image-uploader";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function AccountHome() {
  useRequireAuth({ requiredRole: "customer" });

  return (
    <AccountShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center">
          <h1 className="font-display text-2xl font-bold">My account</h1>
          <p className="mt-2 text-text-muted">Overview, orders, wishlist and profile live here.</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg font-semibold">Profile photo</h2>
          <p className="mt-1 text-sm text-text-muted">JPG, PNG or WebP · up to 5 MB.</p>
          <div className="mt-4">
            <ImageUploader
              kind="profile"
              value={[]}
              onChange={() => undefined}
              uploadEndpoint="/uploads/image"
              label="Profile photo updates via PATCH /api/me after upload."
            />
          </div>
        </div>
      </div>
    </AccountShell>
  );
}

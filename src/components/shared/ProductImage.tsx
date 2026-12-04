"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Package } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductImageProps extends Omit<ImageProps, "src" | "alt"> {
  src?: string | null;
  alt: string;
  fallbackClassName?: string;
}

export function ProductImage({
  src,
  alt,
  className,
  fallbackClassName,
  ...props
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const trimmed = typeof src === "string" ? src.trim() : "";
  const isValid = Boolean(trimmed) && failedSrc !== trimmed;

  if (!isValid) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-soft via-surface-2 to-accent/10 p-4 text-center text-text-muted",
          fallbackClassName,
        )}
        role="img"
        aria-label={alt || "ShopEase product"}
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-surface/80 text-primary shadow-sm">
          <Package className="size-6" aria-hidden="true" />
        </span>
        <span className="text-[11px] font-semibold tracking-wide text-text-muted/80">ShopEase</span>
      </div>
    );
  }

  return (
    <Image
      src={trimmed}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(trimmed)}
      {...props}
    />
  );
}

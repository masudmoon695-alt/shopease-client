"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product, ProductReview, ProductReviewsResponse } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { RatingStars } from "@/components/shared/RatingStars";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { toast } from "sonner";
import { Check, ChevronLeft, ChevronRight, Heart, RotateCcw, Share2, ShieldCheck, ShoppingCart, Truck, X } from "lucide-react";

const TABS = [
  { id: "description", label: "Description" },
  { id: "specifications", label: "Specifications" },
  { id: "features", label: "Features" },
  { id: "reviews", label: "Reviews" },
  { id: "delivery", label: "Delivery & Returns" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [tab, setTab] = useState<TabId>("description");
  const touchStartY = useRef<number | null>(null);

  const id = product.slug ?? product.id;
  const images = product.images ?? [];
  const activeImageIndex = images.length === 0 ? 0 : Math.min(activeImage, images.length - 1);
  const currentImage = images[activeImageIndex];

  const price = product.price ?? 0;
  const discountPrice = product.discount_price ?? null;
  const discount = discountPrice && price > discountPrice ? Math.round((1 - discountPrice / price) * 100) : 0;
  const savings = Math.max(0, price - (discountPrice ?? price));
  const stock = product.stock ?? 0;
  const outOfStock = stock <= 0;
  const lowStock = !outOfStock && stock <= 5;
  const wished = wishlistIds.includes(id);

  const { data: related, isPending: relatedPending } = useQuery({
    queryKey: ["products", "related", id],
    queryFn: () => apiFetch<Product[]>(`/products/${id}/related`),
    enabled: Boolean(id),
  });

  const { data: reviewsData, isPending: reviewsPending } = useQuery({
    queryKey: ["products", "reviews", id],
    queryFn: async (): Promise<{ reviews: ProductReview[]; rating: number; reviewsCount: number }> => {
      const data = await apiFetch<ProductReviewsResponse | ProductReview[]>(`/products/${id}/reviews`);
      const list = Array.isArray(data) ? data : data?.reviews ?? [];
      const first = list[0];
      const rating = !Array.isArray(data) && typeof data?.rating === "number" ? data.rating : first ? first.rating ?? 0 : list.length > 0 ? list.reduce((sum, r) => sum + (r.rating ?? 0), 0) / list.length : 0;
      const reviewsCount = !Array.isArray(data) && typeof data?.reviews_count === "number" ? data.reviews_count : list.length;
      return { reviews: list, rating, reviewsCount };
    },
    enabled: Boolean(id),
  });

  const reviews = reviewsData?.reviews ?? [];
  const avgRating = reviewsData?.rating ?? product.rating ?? 0;
  const reviewsCount = reviewsData?.reviewsCount ?? product.reviews_count ?? reviews.length;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  const goToImage = (index: number) => {
    if (images.length === 0) return;
    setActiveImage((index + images.length) % images.length);
  };

  const addToCart = (qtyToAdd: number) => {
    addItem(id, qtyToAdd);
    toast.success("Added to cart");
  };

  const buyNow = (qtyToAdd: number) => {
    addItem(id, qtyToAdd);
    toast.success("Added to cart");
  };

  const toggleWishlistProduct = () => {
    toggleWishlist(id);
  };

  const shareProduct = async () => {
    const url = `${window.location.origin}/products/${id}`;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: product.title, url });
        return;
      } catch {
        // user dismissed the share sheet; fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy the link. Please copy it from the address bar.");
    }
  };

  const discountLabel = outOfStock ? "Out of stock" : lowStock ? `Low stock — only ${stock} left` : "In stock";

  const stockBadgeClass = outOfStock ? "bg-text-muted/20 text-text-muted" : lowStock ? "bg-warning/15 text-warning" : "bg-success/15 text-success";

  const relatedList = related ?? [];
  const relatedIds = new Set<string>([id]);
  const relatedProducts = relatedList.filter((p) => !relatedIds.has(p.slug ?? p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div
            className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-surface-2"
            onTouchStart={(e) => {
              touchStartY.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartY.current === null) return;
              const delta = (e.changedTouches[0]?.clientY ?? 0) - touchStartY.current;
              touchStartY.current = null;
              if (Math.abs(delta) < 40) return;
              if (delta > 0) goToImage(activeImageIndex - 1);
              else goToImage(activeImageIndex + 1);
            }}
          >
            {currentImage ? (
              <button type="button" onClick={() => setLightboxOpen(true)} className="group relative block h-full w-full" aria-label="Open product image in preview">
                <Image src={currentImage} alt={product.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6 transition-transform duration-300 group-hover:scale-105" />
              </button>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-text-muted">No image</div>
            )}
            {discount > 0 ? (
              <span className="absolute left-3 top-3 z-10 rounded-full bg-danger/90 px-2 py-0.5 text-xs font-bold text-white">-{discount}%</span>
            ) : null}
            {outOfStock ? (
              <span className="absolute right-3 top-3 z-10 rounded-full bg-text-muted/90 px-2 py-0.5 text-xs font-bold text-background">Out of stock</span>
            ) : null}
            {images.length > 1 ? (
              <>
                <button type="button" aria-label="Previous image" onClick={() => goToImage(activeImageIndex - 1)} className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/85 p-2 backdrop-blur transition-colors hover:bg-background">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" aria-label="Next image" onClick={() => goToImage(activeImageIndex + 1)} className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/85 p-2 backdrop-blur transition-colors hover:bg-background">
                  <ChevronRight className="size-5" />
                </button>
              </>
            ) : null}
          </div>
          {images.length > 1 ? (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`relative size-20 shrink-0 overflow-hidden rounded-xl border bg-surface-2 transition-colors ${index === activeImageIndex ? "border-primary ring-2 ring-primary/30" : "border-border"}`}
                >
                  <Image src={image} alt="" fill sizes="80px" className="object-contain p-1" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {lightboxOpen && currentImage ? (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Product image preview">
            <button type="button" onClick={() => setLightboxOpen(false)} aria-label="Close image preview" className="absolute right-4 top-4 z-10 rounded-full bg-background/85 p-3 backdrop-blur transition-colors hover:bg-background">
              <X className="size-6" />
            </button>
            <button type="button" aria-label="Previous image" onClick={() => goToImage(activeImageIndex - 1)} className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/85 p-3 backdrop-blur transition-colors hover:bg-background">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" aria-label="Next image" onClick={() => goToImage(activeImageIndex + 1)} className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/85 p-3 backdrop-blur transition-colors hover:bg-background">
              <ChevronRight className="size-6" />
            </button>
            <div className="relative h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl border bg-background">
              <Image src={currentImage} alt={product.title} fill className="object-contain" />
            </div>
          </div>
        ) : null}

        <div>
          {product.brand ? <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{product.brand}</p> : null}
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">{product.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <RatingStars value={avgRating} size={18} showValue />
            <span className="text-sm text-text-muted">({reviewsCount} reviews)</span>
            {typeof product.sold_count === "number" && product.sold_count > 0 ? <span className="text-sm text-text-muted">· {product.sold_count} sold</span> : null}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <p className="font-display text-3xl font-bold">৳ {(discountPrice ?? price).toLocaleString()}</p>
            {discountPrice ? <p className="text-lg text-text-muted line-through">৳ {price.toLocaleString()}</p> : null}
            {discount > 0 ? <span className="rounded-full bg-danger/90 px-2 py-0.5 text-xs font-bold text-white">-{discount}%</span> : null}
          </div>
          {savings > 0 ? <p className="mt-1 text-sm font-medium text-success">You save ৳ {savings.toLocaleString()}</p> : null}

          <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${stockBadgeClass}`}>
            {outOfStock ? <X className="size-4" /> : <Check className="size-4" />}
            {discountLabel}
          </p>

          {typeof stock === "number" && !outOfStock ? (
            <p className="mt-2 text-sm text-text-muted">
              {lowStock ? `Only ${stock} left in stock — order soon.` : "Good news — it's in stock and ready to ship."}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <QuantityStepper value={qty} onChange={setQty} min={1} max={Math.max(1, stock || 1)} disabled={outOfStock} />
            <div className="flex flex-1 gap-2">
              <Button size="lg" className="flex-1" onClick={() => addToCart(qty)} disabled={outOfStock}>
                <ShoppingCart className="size-5" /> Add to cart
              </Button>
              <Button size="lg" variant="secondary" className="flex-1" onClick={() => buyNow(qty)} disabled={outOfStock}>
                Buy now
              </Button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Button type="button" variant={wished ? "secondary" : "outline"} onClick={toggleWishlistProduct}>
              <Heart className={`size-4 ${wished ? "fill-danger text-danger" : ""}`} /> {wished ? "Wishlisted" : "Wishlist"}
            </Button>
            <Button type="button" variant="outline" onClick={shareProduct}>
              <Share2 className="size-4" /> Share
            </Button>
          </div>

          {product.warranty ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-text-muted">
              <ShieldCheck className="size-4 text-success" /> Warranty: {product.warranty}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-12">
        <div className="flex gap-2 overflow-x-auto border-b border-border">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${tab === t.id ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-foreground"}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === "description" ? (
            <div className="rounded-2xl border border-border bg-surface p-6">
              {product.description ? <p className="text-sm leading-relaxed text-text-muted">{product.description}</p> : <p className="text-sm text-text-muted">Full product description will be updated soon.</p>}
            </div>
          ) : null}

          {tab === "specifications" ? (
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              {product.specifications && Object.keys(product.specifications).length > 0 ? (
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key} className="border-b border-border last:border-0">
                        <th scope="row" className="w-1/2 border-b border-border px-5 py-3 text-left font-medium text-text-muted last:border-0">{key}</th>
                        <td className="border-b border-border px-5 py-3 font-medium last:border-0">{String(value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <EmptyState icon={ShieldCheck} title="No specifications" description="This product has no detailed specifications yet." />
              )}
            </div>
          ) : null}

          {tab === "features" ? (
            <div className="rounded-2xl border border-border bg-surface p-6">
              {product.features && product.features.length > 0 ? (
                <ul className="space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" /> {feature}
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState icon={Check} title="No features listed" description="This product has no feature highlights yet." />
              )}
            </div>
          ) : null}

          {tab === "reviews" ? (
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-surface p-6">
                {reviewsPending ? (
                  <div className="space-y-3">
                    <div className="h-4 w-32 animate-pulse rounded bg-surface-2" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-surface-2" />
                  </div>
                ) : reviews.length === 0 ? (
                  <EmptyState icon={ShieldCheck} title="No reviews yet" description="Be the first to review this product after your purchase." />
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <p className="font-display text-4xl font-bold">{avgRating.toFixed(1)}</p>
                      <div>
                        <RatingStars value={avgRating} size={16} />
                        <p className="text-sm text-text-muted">{reviewsCount} verified purchase reviews</p>
                      </div>
                    </div>
                    <div className="mt-6 space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const count = reviews.filter((r) => Math.round(r.rating ?? 0) === star).length;
                        const width = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
                        return (
                          <div key={star} className="flex items-center gap-3 text-sm">
                            <span className="w-8 font-medium">{star} star</span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${width}%` }} />
                            </div>
                            <span className="w-6 text-right text-text-muted">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
              {reviews.length > 0 ? (
                <ul className="space-y-4">
                  {reviews.map((review) => {
                    const name = review.user?.name ?? "Customer";
                    const initials = name
                      .split(/\s+/)
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase();
                    return (
                      <li key={review.id} className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center gap-3">
                          {review.user?.image ? (
                            <Image src={review.user.image} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                          ) : (
                            <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary">{initials}</span>
                          )}
                          <div>
                            <p className="text-sm font-semibold">{name}</p>
                            <RatingStars value={review.rating ?? 0} size={14} />
                          </div>
                        </div>
                        {review.comment ? <p className="mt-3 text-sm text-text-muted">{review.comment}</p> : null}
                        {typeof review.helpful === "number" ? <p className="mt-2 text-xs text-text-muted">{review.helpful} found this helpful</p> : null}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          ) : null}

          {tab === "delivery" ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="flex items-center gap-2 font-display font-semibold">
                  <Truck className="size-5 text-primary" /> Shipping
                </h3>
                <p className="mt-2 text-sm text-text-muted">Orders are delivered across Bangladesh within 2–5 business days after dispatch. Delivery fee is calculated by the backend at checkout.</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="flex items-center gap-2 font-display font-semibold">
                  <RotateCcw className="size-5 text-primary" /> Returns & refunds
                </h3>
                <p className="mt-2 text-sm text-text-muted">Not happy with your purchase? Start a return from your order page within 7 days of delivery for a refund or exchange.</p>
              </div>
              {product.warranty ? (
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="flex items-center gap-2 font-display font-semibold">
                    <ShieldCheck className="size-5 text-primary" /> Warranty
                  </h3>
                  <p className="mt-2 text-sm text-text-muted">{product.warranty}</p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {related && related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight">Related products</h2>
          {relatedPending ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-3 rounded-2xl border border-border bg-surface p-4">
                  <div className="aspect-square w-full animate-pulse rounded-xl bg-surface-2" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-surface-2" />
                </div>
              ))}
            </div>
          ) : relatedProducts.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div>
            <p className="font-display text-lg font-bold">৳ {(discountPrice ?? price).toLocaleString()}</p>
            {discount > 0 ? <p className="text-xs font-medium text-success">Save {discount}% today</p> : null}
          </div>
          <div className="flex flex-1 gap-2">
            <Button className="flex-1" onClick={() => addToCart(qty)} disabled={outOfStock}>
              <ShoppingCart className="size-4" /> Add to cart
            </Button>
            <Button className="flex-1" variant="secondary" onClick={() => buyNow(qty)} disabled={outOfStock}>
              Buy now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

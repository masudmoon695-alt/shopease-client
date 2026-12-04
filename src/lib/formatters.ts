import type { Product, Shop } from "@/lib/api/types";

const bdtFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export function toNumber(value: number | string | null | undefined, fallback = 0): number {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === "string") {
    const cleaned = value.trim();
    if (!cleaned) return fallback;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

export function formatBDT(amount: number | string | null | undefined): string {
  const num = Math.round(toNumber(amount, 0));
  return `৳ ${bdtFormatter.format(num)}`;
}

export function getProductPrice(product: Product) {
  const price = toNumber(product.price, 0);
  const rawDiscount = product.discount_price !== null && product.discount_price !== undefined
    ? toNumber(product.discount_price, 0)
    : 0;
  const hasDiscount = rawDiscount > 0 && rawDiscount < price;
  const discountPrice = hasDiscount ? rawDiscount : null;
  const currentPrice = discountPrice ?? price;
  const discountPercent = hasDiscount && price > 0 ? Math.round((1 - rawDiscount / price) * 100) : 0;
  const savings = hasDiscount ? Math.max(0, price - rawDiscount) : 0;

  return {
    price,
    discountPrice,
    currentPrice,
    hasDiscount,
    discountPercent,
    savings,
  };
}

export function getProductStock(product: Product): number {
  const raw = product.stock_quantity ?? product.stock;
  return Math.max(0, Math.floor(toNumber(raw, 0)));
}

export function getProductLowStockThreshold(product: Product): number {
  return Math.max(1, Math.floor(toNumber(product.low_stock_threshold, 5)));
}

export function getProductRating(product: Product) {
  const rating = toNumber(product.avg_rating ?? product.rating, 0);
  const count = Math.max(0, Math.floor(toNumber(product.rating_count ?? product.reviews_count, 0)));
  return {
    rating: Math.min(5, Math.max(0, rating)),
    count,
  };
}

export function getProductImages(product: Product): string[] {
  if (!Array.isArray(product.images)) return [];
  return product.images.filter((img): img is string => typeof img === "string" && img.trim().length > 0);
}

export function isNewArrival(product: Product): boolean {
  if (!product.created_at) return false;
  const created = new Date(product.created_at).getTime();
  if (Number.isNaN(created)) return false;
  const fourteenDays = 14 * 24 * 60 * 60 * 1000;
  return Date.now() - created <= fourteenDays;
}

export function normalizeShop(shop: Shop) {
  return {
    id: shop.id ?? shop.user_id ?? shop.shop_slug ?? shop.slug ?? "",
    name: shop.shop_name ?? shop.name ?? "ShopEase Seller",
    slug: shop.shop_slug ?? shop.slug ?? shop.id ?? "",
    description: shop.description ?? null,
    logo: shop.logo ?? null,
    banner: shop.banner ?? null,
    phone: shop.phone ?? null,
    address: shop.address ?? null,
    district: shop.district ?? null,
    rating: toNumber(shop.avg_rating ?? shop.rating, 0),
    reviewCount: toNumber(shop.review_count ?? shop.products_count, 0),
    productsCount: shop.products_count,
  };
}

export function formatReadableDate(dateString?: string | null): string {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

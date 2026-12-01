import { apiFetch } from "./client";
import type { Product, ProductReview, ProductReviewsResponse } from "./types";

export interface ProductReviewsData {
  reviews: ProductReview[];
  rating: number;
  reviewsCount: number;
}

export async function getProductBySlug(slug: string): Promise<Product> {
  return apiFetch<Product>(`/products/${slug}`);
}

export async function getProductReviews(slug: string): Promise<ProductReviewsData> {
  const data = await apiFetch<ProductReviewsResponse | ProductReview[]>(`/products/${slug}/reviews`);
  const list = Array.isArray(data) ? data : data?.reviews ?? [];
  const first = list[0];
  const rating =
    !Array.isArray(data) && typeof data?.rating === "number"
      ? data.rating
      : first
        ? first.rating ?? 0
        : list.length > 0
          ? list.reduce((sum, r) => sum + (r.rating ?? 0), 0) / list.length
          : 0;
  const reviewsCount = !Array.isArray(data) && typeof data?.reviews_count === "number" ? data.reviews_count : list.length;
  return { reviews: list, rating, reviewsCount };
}

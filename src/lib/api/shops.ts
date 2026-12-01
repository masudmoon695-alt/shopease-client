import { apiFetch } from "./client";
import type { Shop } from "./types";

export async function getShopBySlug(slug: string): Promise<Shop> {
  return apiFetch<Shop>(`/shops/${slug}`);
}

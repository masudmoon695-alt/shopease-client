import { apiFetch } from "./client";

export interface CartItem {
  productId: string;
  qty: number;
}

export interface ServerCartItem {
  id: string;
  productId: string;
  product: Record<string, unknown>;
  qty: number;
}

export interface ServerCart {
  items: ServerCartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
  freeDeliveryRemaining: number;
}

export async function getCart(): Promise<ServerCart> {
  return apiFetch<ServerCart>("/cart");
}

export async function addToCart(productId: string, qty = 1): Promise<ServerCart> {
  return apiFetch<ServerCart>("/cart", { method: "POST", body: { productId, quantity: qty } });
}

export async function updateCartItem(cartItemId: string, qty: number): Promise<ServerCart> {
  return apiFetch<ServerCart>(`/cart/${cartItemId}`, { method: "PATCH", body: { quantity: qty } });
}

export async function removeFromCart(cartItemId: string): Promise<ServerCart> {
  return apiFetch<ServerCart>(`/cart/${cartItemId}`, { method: "DELETE" });
}

export async function clearCart(): Promise<{ success: boolean }> {
  return apiFetch<{ success: boolean }>("/cart", { method: "DELETE" });
}

export async function syncGuestCart(
  items: CartItem[],
  productMap?: Map<string, { id: string; slug?: string }>
): Promise<ServerCart> {
  let result: ServerCart = { items: [], subtotal: 0, discount: 0, deliveryFee: 0, total: 0, freeDeliveryThreshold: 0, freeDeliveryRemaining: 0 };
  for (const item of items) {
    let uuid = item.productId;
    // If productMap provided, try to resolve slug to UUID
    if (productMap) {
      const product = productMap.get(item.productId) || 
        Array.from(productMap.values()).find(p => p.slug === item.productId);
      if (product) uuid = product.id;
    }
    result = await addToCart(uuid, item.qty);
  }
  return result;
}
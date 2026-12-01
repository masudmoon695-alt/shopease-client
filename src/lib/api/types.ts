export type Role = "customer" | "seller" | "admin";

export type SellerStatus = "none" | "pending" | "approved" | "rejected";

export interface User {
  id: string;
  email: string;
  name?: string | null;
  phone?: string | null;
  image?: string | null;
  role?: Role;
  seller_status?: SellerStatus;
}

export interface Session {
  user?: User;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  parent_id?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: string;
  slug?: string;
  title: string;
  brand?: string | null;
  category_id?: string | null;
  price?: number | null;
  discount_price?: number | null;
  stock?: number;
  status?: string;
  images?: string[];
  specifications?: Record<string, string | number> | null;
  features?: string[];
  rating?: number;
  reviews_count?: number;
  sold_count?: number;
  created_at?: string;
  endDate?: string;
}

export interface ApiErrorShape {
  message?: string;
  error?: string;
  code?: string;
  details?: unknown;
}

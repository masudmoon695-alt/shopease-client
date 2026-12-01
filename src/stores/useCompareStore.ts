import { create } from "zustand";

interface CompareState {
  productIds: string[];
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  has: (productId: string) => boolean;
}

export const useCompareStore = create<CompareState>((set, get) => ({
  productIds: [],
  toggle: (productId) =>
    set((state) => {
      const existing = state.productIds.includes(productId);
      const next = existing ? state.productIds.filter((id) => id !== productId) : [...state.productIds, productId];
      return { productIds: next.slice(-4) };
    }),
  remove: (productId) => set((state) => ({ productIds: state.productIds.filter((id) => id !== productId) })),
  clear: () => set({ productIds: [] }),
  has: (productId) => get().productIds.includes(productId),
}));

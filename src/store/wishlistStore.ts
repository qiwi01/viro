import { create } from 'zustand';
import { Product } from '@/types';

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  moveToCart: (productId: string) => Product | null;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (product) => {
    set((state) => {
      if (state.items.find((p) => p.id === product.id)) return state;
      return { items: [...state.items, product] };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((p) => p.id !== productId),
    }));
  },

  toggleItem: (product) => {
    const exists = get().items.find((p) => p.id === product.id);
    if (exists) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },

  isWishlisted: (productId) => {
    return get().items.some((p) => p.id === productId);
  },

  moveToCart: (productId) => {
    const product = get().items.find((p) => p.id === productId);
    if (product) {
      get().removeItem(productId);
      return product;
    }
    return null;
  },

  clearWishlist: () => set({ items: [] }),
}));
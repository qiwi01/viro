import { create } from 'zustand';
import { CartItem, Product, ProductVariant, Coupon } from '@/types';

interface CartStore {
  items: CartItem[];
  coupon: Coupon | null;
  discount: number;
  isOpen: boolean;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  coupon: null,
  discount: 0,
  isOpen: false,

  addItem: (product, variant, quantity = 1) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id && item.variant.id === variant.id
      );

      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return { items: updated };
      }

      const newItem: CartItem = {
        id: `${product.id}-${variant.id}-${Date.now()}`,
        product,
        variant,
        quantity,
      };
      return { items: [...state.items, newItem] };
    });
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  updateQuantity: (id, quantity) => {
    if (quantity < 1) return;
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ items: [], coupon: null, discount: 0 }),

  applyCoupon: (coupon) => {
    const subtotal = get().getSubtotal();
    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = (subtotal * coupon.value) / 100;
    } else {
      discount = coupon.value;
    }
    set({ coupon, discount });
  },

  removeCoupon: () => set({ coupon: null, discount: 0 }),

  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  getSubtotal: () => {
    return get().items.reduce((total, item) => {
      const price = item.variant.salePrice || item.variant.price;
      return total + price * item.quantity;
    }, 0);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const shipping = subtotal > 100000 ? 0 : 5000;
    return subtotal + shipping - get().discount;
  },

  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
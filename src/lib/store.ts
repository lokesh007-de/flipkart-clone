import { create } from 'zustand';
import { Product } from './data';

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Product, size?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getTotalMRP: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addToCart: (product, size) => set((state) => {
    const existingItem = state.items.find(
      (item) => item.product.id === product.id && item.size === size
    );

    if (existingItem) {
      return {
        items: state.items.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
    }

    return { items: [...state.items, { product, quantity: 1, size }] };
  }),
  removeFromCart: (productId, size) => set((state) => ({
    items: state.items.filter(
      (item) => !(item.product.id === productId && item.size === size)
    ),
  })),
  updateQuantity: (productId, quantity, size) => set((state) => ({
    items: state.items.map((item) =>
      item.product.id === productId && item.size === size
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    ),
  })),
  clearCart: () => set({ items: [] }),
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },
  getTotalMRP: () => {
    return get().items.reduce((total, item) => total + (item.product.mrp * item.quantity), 0);
  }
}));

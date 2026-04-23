import { create } from 'zustand';
import type { CartItem, Product } from '../types';

// ─────────────────────────────────────────────
// CART STORE — Zustand + sessionStorage
//
// Why Zustand over Context API?
// ✓ Less boilerplate — no Provider nesting
// ✓ Selective re-renders (performance)
// ✓ Built-in devtools support
// ✓ Cleaner async patterns
// ✓ Easier to scale
// ─────────────────────────────────────────────

const SESSION_KEY = 'alesha_cart';

function loadFromSession(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CartItem[];
  } catch {
    return [];
  }
}

function saveToSession(items: CartItem[]): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(items));
  } catch {
    // sessionStorage not available (private mode, etc.)
  }
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: loadFromSession(),

  addItem: (product: Product) => {
    const { items } = get();
    const existing = items.find((i) => i.product.id === product.id);

    let updated: CartItem[];
    if (existing) {
      updated = items.map((i) =>
        i.product.id === product.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
    } else {
      updated = [...items, { product, quantity: 1 }];
    }

    saveToSession(updated);
    set({ items: updated });
  },

  removeItem: (productId: string) => {
    const updated = get().items.filter((i) => i.product.id !== productId);
    saveToSession(updated);
    set({ items: updated });
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity < 1) {
      get().removeItem(productId);
      return;
    }
    const updated = get().items.map((i) =>
      i.product.id === productId ? { ...i, quantity } : i
    );
    saveToSession(updated);
    set({ items: updated });
  },

  clearCart: () => {
    sessionStorage.removeItem(SESSION_KEY);
    set({ items: [] });
  },

  totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

  totalPrice: () =>
    get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
}));

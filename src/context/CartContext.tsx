import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS, getProductById, type Product, type ProductId } from '../data/products';
import { safeStorageGet, safeStorageSet, type CurrencyCode } from '../utils/currency';

export const CART_STORAGE_KEY = 'coya_cart';

export interface CartItemStored {
  id: ProductId;
  quantity: number;
}

export interface CartItemDetailed {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItemStored[];
  detailedItems: CartItemDetailed[];
  totalCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (id: ProductId, quantity?: number) => void;
  addRitualBundle: () => void;
  updateQuantity: (id: ProductId, quantity: number) => void;
  removeItem: (id: ProductId) => void;
  clearCart: () => void;
  getTotal: (currency: CurrencyCode) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function hydrateCart(): CartItemStored[] {
  const storage = typeof window !== 'undefined' ? window.localStorage : undefined;
  const raw = safeStorageGet(storage, CART_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const merged = new Map<ProductId, number>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const product = getProductById(typeof entry.id === 'string' ? entry.id : undefined);
      const qty = Number(entry.quantity);
      if (!product || !Number.isFinite(qty) || qty <= 0) continue;
      const cleanQty = Math.floor(qty);
      if (cleanQty <= 0) continue;
      merged.set(product.id, (merged.get(product.id) ?? 0) + cleanQty);
    }

    return Array.from(merged.entries()).map(([id, quantity]) => ({ id, quantity }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemStored[]>(() => hydrateCart());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const storage = typeof window !== 'undefined' ? window.localStorage : undefined;
    safeStorageSet(storage, CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((id: ProductId, quantity = 1) => {
    const qty = Math.max(1, Math.floor(quantity));
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + qty } : item,
        );
      }
      return [...prev, { id, quantity: qty }];
    });
  }, []);

  const addRitualBundle = useCallback(() => {
    setItems((prev) => {
      const nextMap = new Map<ProductId, number>(prev.map((item) => [item.id, item.quantity]));
      for (const product of PRODUCTS) {
        nextMap.set(product.id, (nextMap.get(product.id) ?? 0) + 1);
      }
      return Array.from(nextMap.entries()).map(([id, quantity]) => ({ id, quantity }));
    });
  }, []);

  const updateQuantity = useCallback((id: ProductId, quantity: number) => {
    const cleanQty = Math.floor(quantity);
    setItems((prev) => {
      if (cleanQty <= 0) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) => (item.id === id ? { ...item, quantity: cleanQty } : item));
    });
  }, []);

  const removeItem = useCallback((id: ProductId) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const detailedItems = useMemo<CartItemDetailed[]>(() => {
    const list: CartItemDetailed[] = [];
    for (const entry of items) {
      const product = getProductById(entry.id);
      if (product) list.push({ product, quantity: entry.quantity });
    }
    return list;
  }, [items]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const getTotal = useCallback(
    (currency: CurrencyCode) => {
      const raw = detailedItems.reduce(
        (sum, item) => sum + item.product.prices[currency] * item.quantity,
        0,
      );
      if (currency === 'XOF') return Math.round(raw);
      return Math.round(raw * 100) / 100;
    },
    [detailedItems],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      detailedItems,
      totalCount,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      addRitualBundle,
      updateQuantity,
      removeItem,
      clearCart,
      getTotal,
    }),
    [
      items,
      detailedItems,
      totalCount,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      addRitualBundle,
      updateQuantity,
      removeItem,
      clearCart,
      getTotal,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

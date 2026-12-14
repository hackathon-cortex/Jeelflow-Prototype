"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  CartItem,
  CustomerDetails,
  OrderResultRecord,
  OrderTotals,
  Product,
} from "@/types";
import { calculateOrderTotals } from "@/lib/pricing";

const CART_STORAGE_KEY = "jeelflow_demo_cart_v1";
const DRAFT_CUSTOMER_KEY = "jeelflow_demo_checkout_draft_v1";
const LAST_ORDER_KEY = "jeelflow_demo_last_order_v1";
const CART_EVENT = "jeelflow-cart-updated";
const EMPTY_CART: CartItem[] = [];

let cachedCartRaw: string | null = null;
let cachedCartParsed: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedCartRaw) return cachedCartParsed;
    cachedCartRaw = raw;
    if (!raw) {
      cachedCartParsed = EMPTY_CART;
      return cachedCartParsed;
    }
    const parsed = JSON.parse(raw);
    cachedCartParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedCartParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCartStorage(nextItems: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextItems);
    cachedCartRaw = serialized;
    cachedCartParsed = nextItems;
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeCart(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === CART_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function subscribeNoop(): () => void {
  return () => {};
}

interface ToastMessage {
  id: number;
  text: string;
  tone: "success" | "info" | "error";
}

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  totalItemsCount: number;
  totals: OrderTotals;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (text: string, tone?: "success" | "info" | "error") => void;
  addToCart: (product: Product, quantity?: number, selectedSize?: string) => void;
  removeFromCart: (productId: string, selectedSize?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedSize?: string) => void;
  clearCart: () => void;
  saveCustomerDraft: (customer: CustomerDetails) => void;
  loadCustomerDraft: () => CustomerDetails | null;
  saveOrderResult: (order: OrderResultRecord) => void;
  loadOrderResult: () => OrderResultRecord | null;
}

const CartContext = createContext<CartContextValue | null>(null);

function itemMatches(item: CartItem, productId: string, selectedSize?: string): boolean {
  return item.productId === productId && (item.selectedSize ?? "") === (selectedSize ?? "");
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => EMPTY_CART
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (text: string, tone: "success" | "info" | "error" = "success") => {
      setToast({ id: Date.now(), text, tone });
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, selectedSize?: string) => {
      const safeQty = Math.max(1, Math.min(999, Math.floor(quantity)));
      const resolvedSize = selectedSize ?? product.sizeOptions?.[0];
      const current = readCartSnapshot();
      const existingIndex = current.findIndex((i) =>
        itemMatches(i, product.id, resolvedSize)
      );

      let next: CartItem[];
      if (existingIndex >= 0) {
        next = [...current];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: Math.min(999, next[existingIndex].quantity + safeQty),
        };
      } else {
        next = [
          ...current,
          {
            productId: product.id,
            sku: product.sku,
            slug: product.slug,
            name: product.name,
            categoryName: product.categoryName,
            image: product.image,
            demoPrice: product.demoPrice,
            unitLabel: product.unitLabel,
            selectedSize: resolvedSize,
            quantity: safeQty,
          },
        ];
      }
      writeCartStorage(next);
      showToast(`Added ${safeQty} × ${product.name} to cart`, "success");
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, selectedSize?: string) => {
      const next = readCartSnapshot().filter(
        (item) => !itemMatches(item, productId, selectedSize)
      );
      writeCartStorage(next);
      showToast("Item removed from cart", "info");
    },
    [showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number, selectedSize?: string) => {
      const safeQty = Math.floor(quantity);
      const current = readCartSnapshot();
      const next =
        safeQty <= 0
          ? current.filter((item) => !itemMatches(item, productId, selectedSize))
          : current.map((item) =>
              itemMatches(item, productId, selectedSize)
                ? { ...item, quantity: Math.min(999, safeQty) }
                : item
            );
      writeCartStorage(next);
    },
    []
  );

  const clearCart = useCallback(() => {
    writeCartStorage([]);
  }, []);

  const saveCustomerDraft = useCallback((customer: CustomerDetails) => {
    try {
      window.localStorage.setItem(DRAFT_CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const loadCustomerDraft = useCallback((): CustomerDetails | null => {
    try {
      const raw = window.localStorage.getItem(DRAFT_CUSTOMER_KEY);
      return raw ? (JSON.parse(raw) as CustomerDetails) : null;
    } catch {
      return null;
    }
  }, []);

  const saveOrderResult = useCallback((order: OrderResultRecord) => {
    try {
      window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const loadOrderResult = useCallback((): OrderResultRecord | null => {
    try {
      const raw = window.localStorage.getItem(LAST_ORDER_KEY);
      return raw ? (JSON.parse(raw) as OrderResultRecord) : null;
    } catch {
      return null;
    }
  }, []);

  const totalItemsCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totals = useMemo(() => calculateOrderTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isHydrated,
      totalItemsCount,
      totals,
      toast,
      dismissToast,
      showToast,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      saveCustomerDraft,
      loadCustomerDraft,
      saveOrderResult,
      loadOrderResult,
    }),
    [
      items,
      isHydrated,
      totalItemsCount,
      totals,
      toast,
      dismissToast,
      showToast,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      saveCustomerDraft,
      loadCustomerDraft,
      saveOrderResult,
      loadOrderResult,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

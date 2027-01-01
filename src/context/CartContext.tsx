"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  CartItem,
  CustomerDetails,
  OrderResultRecord,
  OrderTotals,
  ProductDTO,
  ProductVariantDTO,
} from "@/types";
import { calculateOrderTotals } from "@/lib/pricing";
import { useAuth } from "@/context/AuthContext";

const CART_STORAGE_KEY = "jeelflow_demo_cart_v2";
const WISHLIST_STORAGE_KEY = "jeelflow_demo_wishlist_v1";
const COMPARE_STORAGE_KEY = "jeelflow_demo_compare_v1";
const DRAFT_CUSTOMER_KEY = "jeelflow_demo_checkout_draft_v1";
const LAST_ORDER_KEY = "jeelflow_demo_last_order_v1";
const STORE_EVENT = "jeelflow-store-updated";
const EMPTY_CART: CartItem[] = [];
const EMPTY_IDS: string[] = [];

function makeStoreReader<T>(key: string, fallback: T) {
  let cachedRaw: string | null = null;
  let cachedVal: T = fallback;
  return () => {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === cachedRaw) return cachedVal;
      cachedRaw = raw;
      if (!raw) {
        cachedVal = fallback;
        return cachedVal;
      }
      const parsed = JSON.parse(raw);
      cachedVal = Array.isArray(parsed) ? (parsed as T) : fallback;
      return cachedVal;
    } catch {
      return fallback;
    }
  };
}

const readGuestCartSnapshot = makeStoreReader<CartItem[]>(
  CART_STORAGE_KEY,
  EMPTY_CART
);
const readWishlistSnapshot = makeStoreReader<string[]>(
  WISHLIST_STORAGE_KEY,
  EMPTY_IDS
);
const readCompareSnapshot = makeStoreReader<string[]>(
  COMPARE_STORAGE_KEY,
  EMPTY_IDS
);

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore quota errors
  }
}

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORE_EVENT, callback);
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
  wishlistIds: string[];
  compareIds: string[];
  isHydrated: boolean;
  totalItemsCount: number;
  totals: OrderTotals;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (text: string, tone?: "success" | "info" | "error") => void;
  addToCart: (
    product: ProductDTO,
    variant?: ProductVariantDTO,
    quantity?: number
  ) => void;
  removeFromCart: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => Promise<void>;
  toggleWishlist: (productId: string, productName?: string) => void;
  toggleCompare: (productId: string, productName?: string) => void;
  clearCompare: () => void;
  saveCustomerDraft: (customer: CustomerDetails) => void;
  loadCustomerDraft: () => CustomerDetails | null;
  saveOrderResult: (order: OrderResultRecord) => void;
  loadOrderResult: () => OrderResultRecord | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const guestItems = useSyncExternalStore(
    subscribeStore,
    readGuestCartSnapshot,
    () => EMPTY_CART
  );
  const wishlistIds = useSyncExternalStore(
    subscribeStore,
    readWishlistSnapshot,
    () => EMPTY_IDS
  );
  const compareIds = useSyncExternalStore(
    subscribeStore,
    readCompareSnapshot,
    () => EMPTY_IDS
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const [dbCartItems, setDbCartItems] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const syncedUserIdRef = useRef<string | null>(null);
  const cartMutationSeqRef = useRef(0);

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  const isCustomer = user?.role === "CUSTOMER";
  const items = isCustomer ? dbCartItems : guestItems;

  // Hydrate & merge guest localStorage cart into customer's DB cart upon login
  useEffect(() => {
    if (!isHydrated) return;

    if (!user || user.role !== "CUSTOMER") {
      syncedUserIdRef.current = null;
      return;
    }

    if (syncedUserIdRef.current === user.id) return;
    syncedUserIdRef.current = user.id;

    let cancelled = false;
    const startSeq = cartMutationSeqRef.current;
    (async () => {
      const localGuest = readGuestCartSnapshot();
      try {
        if (localGuest.length > 0) {
          const res = await fetch("/api/cart/merge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              items: localGuest.map((i) => ({
                variantId: i.variantId,
                quantity: i.quantity,
              })),
            }),
          });
          if (res.ok) {
            const data = (await res.json()) as { items: CartItem[] };
            if (!cancelled && cartMutationSeqRef.current === startSeq) {
              setDbCartItems(data.items);
              writeStorage(CART_STORAGE_KEY, []);
            }
            return;
          }
        }

        const res = await fetch("/api/cart");
        if (res.ok) {
          const data = (await res.json()) as { items: CartItem[] };
          if (!cancelled && cartMutationSeqRef.current === startSeq) {
            setDbCartItems(data.items);
          }
        }
      } catch {
        // Ignore transient fetch errors
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isHydrated, user]);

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

  const syncDbCart = useCallback(
    async (nextItems: CartItem[]) => {
      if (!isCustomer) return;
      try {
        await fetch("/api/cart", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: nextItems.map((i) => ({
              variantId: i.variantId,
              quantity: i.quantity,
            })),
          }),
        });
      } catch {
        // Ignore transient errors
      }
    },
    [isCustomer]
  );

  const addToCart = useCallback(
    (product: ProductDTO, variant?: ProductVariantDTO, quantity = 1) => {
      const selectedVariant = variant ?? product.variants[0];
      if (!selectedVariant) return;

      const safeQty = Math.max(1, Math.min(999, Math.floor(quantity)));
      const current = isCustomer ? dbCartItems : readGuestCartSnapshot();
      const existingIndex = current.findIndex(
        (i) => i.variantId === selectedVariant.id
      );

      let next: CartItem[];
      if (existingIndex >= 0) {
        next = [...current];
        next[existingIndex] = {
          ...next[existingIndex],
          demoPrice: selectedVariant.demoPrice,
          quantity: Math.min(999, next[existingIndex].quantity + safeQty),
        };
      } else {
        next = [
          ...current,
          {
            productId: product.id,
            variantId: selectedVariant.id,
            sku: selectedVariant.sku,
            slug: product.slug,
            name: product.name,
            categoryId: product.categoryId,
            categoryName: product.categoryName,
            image: product.image,
            demoPrice: selectedVariant.demoPrice,
            unitLabel: selectedVariant.unitLabel,
            selectedSize: selectedVariant.sizeLabel,
            quantity: safeQty,
          },
        ];
      }

      cartMutationSeqRef.current += 1;
      if (isCustomer) {
        setDbCartItems(next);
        void syncDbCart(next);
      } else {
        writeStorage(CART_STORAGE_KEY, next);
      }
      showToast(
        `Added ${safeQty} × ${product.name} (${selectedVariant.sizeLabel})`,
        "success"
      );
    },
    [dbCartItems, isCustomer, showToast, syncDbCart]
  );

  const removeFromCart = useCallback(
    (variantId: string) => {
      cartMutationSeqRef.current += 1;
      const current = isCustomer ? dbCartItems : readGuestCartSnapshot();
      const next = current.filter((i) => i.variantId !== variantId);
      if (isCustomer) {
        setDbCartItems(next);
        void syncDbCart(next);
      } else {
        writeStorage(CART_STORAGE_KEY, next);
      }
      showToast("Item removed from cart", "info");
    },
    [dbCartItems, isCustomer, showToast, syncDbCart]
  );

  const updateQuantity = useCallback(
    (variantId: string, quantity: number) => {
      cartMutationSeqRef.current += 1;
      const safeQty = Math.floor(quantity);
      const current = isCustomer ? dbCartItems : readGuestCartSnapshot();
      const next =
        safeQty <= 0
          ? current.filter((i) => i.variantId !== variantId)
          : current.map((i) =>
              i.variantId === variantId
                ? { ...i, quantity: Math.min(999, safeQty) }
                : i
            );
      if (isCustomer) {
        setDbCartItems(next);
        void syncDbCart(next);
      } else {
        writeStorage(CART_STORAGE_KEY, next);
      }
    },
    [dbCartItems, isCustomer, syncDbCart]
  );

  const clearCart = useCallback(async () => {
    cartMutationSeqRef.current += 1;
    setDbCartItems([]);
    setIsCartDrawerOpen(false);
    writeStorage(CART_STORAGE_KEY, []);
    if (isCustomer) {
      await syncDbCart([]);
    }
  }, [isCustomer, syncDbCart]);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      const current = readWishlistSnapshot();
      const exists = current.includes(productId);
      const next = exists
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      writeStorage(WISHLIST_STORAGE_KEY, next);
      showToast(
        exists
          ? `Removed ${productName ?? "item"} from wishlist`
          : `Saved ${productName ?? "item"} to wishlist`,
        exists ? "info" : "success"
      );
    },
    [showToast]
  );

  const toggleCompare = useCallback(
    (productId: string, productName?: string) => {
      const current = readCompareSnapshot();
      const exists = current.includes(productId);
      if (exists) {
        writeStorage(
          COMPARE_STORAGE_KEY,
          current.filter((id) => id !== productId)
        );
        showToast(`Removed ${productName ?? "item"} from compare`, "info");
        return;
      }
      if (current.length >= 3) {
        showToast("Compare supports up to 3 products at a time.", "error");
        return;
      }
      writeStorage(COMPARE_STORAGE_KEY, [...current, productId]);
      showToast(
        `Added ${productName ?? "item"} to compare (${current.length + 1}/3)`,
        "success"
      );
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    writeStorage(COMPARE_STORAGE_KEY, []);
  }, []);

  const saveCustomerDraft = useCallback((customer: CustomerDetails) => {
    try {
      window.localStorage.setItem(DRAFT_CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // Ignore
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
      // Ignore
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
      wishlistIds,
      compareIds,
      isHydrated,
      totalItemsCount,
      totals,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      toast,
      dismissToast,
      showToast,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      saveCustomerDraft,
      loadCustomerDraft,
      saveOrderResult,
      loadOrderResult,
    }),
    [
      items,
      wishlistIds,
      compareIds,
      isHydrated,
      totalItemsCount,
      totals,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      toast,
      dismissToast,
      showToast,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      toggleCompare,
      clearCompare,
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

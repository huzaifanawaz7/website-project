"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { menuItems, type MenuItem } from "@/data/menu";

export type CartLine = { id: string; qty: number };
export type CartDetail = { item: MenuItem; qty: number };

type AuthMode = "signin" | "signup";

type StoreShape = {
  cart: CartLine[];
  cartDetails: CartDetail[];
  cartCount: number;
  cartTotal: number;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  sideOpen: boolean;
  setSideOpen: (v: boolean) => void;
  authOpen: AuthMode | false;
  setAuthOpen: (v: AuthMode | false) => void;
};

const StoreContext = createContext<StoreShape | null>(null);

const STORAGE_KEY = "knb-cart-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState<AuthMode | false>(false);

  // Load saved cart once on mount.
  // An effect is required here: reading localStorage during render would
  // break SSR hydration (server renders an empty cart).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCart(
            parsed.filter(
              (l) =>
                l &&
                typeof l.id === "string" &&
                menuItems.some((m) => m.id === l.id) &&
                typeof l.qty === "number" &&
                l.qty > 0
            )
          );
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  // Persist cart
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // storage unavailable
    }
  }, [cart]);

  const addItem = useCallback((id: string) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) {
        return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { id, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty } : l))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartDetails = useMemo<CartDetail[]>(
    () =>
      cart
        .map((l) => ({
          item: menuItems.find((m) => m.id === l.id)!,
          qty: l.qty,
        }))
        .filter((d) => Boolean(d.item)),
    [cart]
  );

  const cartCount = useMemo(
    () => cartDetails.reduce((sum, d) => sum + d.qty, 0),
    [cartDetails]
  );

  const cartTotal = useMemo(
    () => cartDetails.reduce((sum, d) => sum + d.qty * d.item.price, 0),
    [cartDetails]
  );

  const value: StoreShape = {
    cart,
    cartDetails,
    cartCount,
    cartTotal,
    addItem,
    removeItem,
    setQty,
    clearCart,
    cartOpen,
    setCartOpen,
    sideOpen,
    setSideOpen,
    authOpen,
    setAuthOpen,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

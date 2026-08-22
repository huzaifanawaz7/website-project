"use client";

import { ShoppingBag } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useStore } from "@/context/StoreContext";
import { formatPKR, waLink } from "@/lib/site";

export default function MobileOrderBar() {
  const { cartCount, cartTotal, setCartOpen } = useStore();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-charcoal/95 px-4 pb-[env(safe-area-inset-bottom)] pt-3 backdrop-blur-md md:hidden">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-saffron py-3 text-sm font-bold text-charcoal transition-all duration-200 active:scale-[0.98]"
        >
          <ShoppingBag size={17} />
          {cartCount > 0
            ? `View Order (${cartCount}) · ${formatPKR(cartTotal)}`
            : "View Order"}
        </button>
        <a
          href={waLink("Assalam o Alaikum! I want to place an order.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="grid w-14 place-items-center rounded-full bg-wa text-white transition-all duration-200 active:scale-95"
        >
          <WhatsAppIcon size={22} />
        </a>
      </div>
    </div>
  );
}

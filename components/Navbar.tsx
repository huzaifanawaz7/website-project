"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogIn, Phone, ShoppingBag, UserPlus } from "lucide-react";
import { SITE } from "@/lib/site";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
  const pathname = usePathname();
  const { setSideOpen, setCartOpen, cartCount, setAuthOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-forest/95 shadow-lg shadow-black/10 backdrop-blur-md"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-20">
        {/* Left — hamburger + logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSideOpen(true)}
            aria-label="Open navigation menu"
            className="group flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-cream/25 text-cream transition-all duration-200 hover:border-saffron hover:bg-cream/10"
          >
            <span className="h-[2px] w-5 rounded bg-current transition-all duration-200 group-hover:w-6" />
            <span className="h-[2px] w-3.5 self-center rounded bg-current transition-all duration-200 group-hover:w-6" />
            <span className="h-[2px] w-5 rounded bg-current transition-all duration-200 group-hover:w-6" />
          </button>

          <Link href="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-saffron font-display text-xl tracking-wide text-forest shadow-md transition-transform duration-300 group-hover:rotate-6 md:h-11 md:w-11 md:text-2xl">
              KN
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg tracking-wider text-cream md:text-xl">
                KARACHI NASEEB
              </span>
              <span className="mt-1 block font-urdu text-[11px] leading-none text-saffron-light md:text-xs">
                {SITE.urduName}
              </span>
            </span>
          </Link>
        </div>

        {/* Right — phone, cart, auth */}
        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={SITE.phoneTel}
            className="hidden items-center gap-2 text-sm font-medium text-cream/90 transition-colors duration-200 hover:text-saffron-light xl:flex"
          >
            <Phone size={16} />
            {SITE.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open your order (${cartCount} items)`}
            className="relative grid h-10 w-10 place-items-center rounded-xl text-cream transition-all duration-200 hover:bg-cream/10 hover:text-saffron-light"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-chili px-1 text-[11px] font-bold text-cream">
                {cartCount}
              </span>
            )}
          </button>

          <span className="hidden h-6 w-px bg-cream/20 sm:block" />

          <button
            type="button"
            onClick={() => setAuthOpen("signin")}
            aria-label="Sign in"
            className="hidden items-center gap-1.5 rounded-full border border-cream/30 px-4 py-2 text-sm font-medium text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-forest sm:inline-flex"
          >
            <LogIn size={16} />
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setAuthOpen("signin")}
            aria-label="Sign in"
            className="grid h-10 w-10 place-items-center rounded-xl border border-cream/30 text-cream transition-all duration-200 hover:bg-cream hover:text-forest sm:hidden"
          >
            <LogIn size={18} />
          </button>

          <button
            type="button"
            onClick={() => setAuthOpen("signup")}
            className="inline-flex items-center gap-1.5 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-light hover:shadow-lg hover:shadow-saffron/25 active:translate-y-0"
          >
            <UserPlus size={16} />
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

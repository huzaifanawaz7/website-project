"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MapPin, Phone, X } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { useStore } from "@/context/StoreContext";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sideOpen, setSideOpen } = useStore();

  // Lock body scroll + Esc key while open
  useEffect(() => {
    document.body.style.overflow = sideOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSideOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [sideOpen, setSideOpen]);

  return (
    <AnimatePresence>
      {sideOpen && (
        <>
          <motion.div
            key="sidebar-backdrop"
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSideOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            key="sidebar-panel"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="pattern-desi fixed left-0 top-0 z-[61] flex h-dvh w-[86vw] max-w-sm flex-col bg-forest-deep"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cream/10 p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-saffron font-display text-xl text-forest">
                  KN
                </span>
                <span className="leading-none">
                  <span className="block font-display text-lg tracking-wider text-cream">
                    KARACHI NASEEB
                  </span>
                  <span className="mt-1 block font-urdu text-[11px] leading-none text-saffron-light">
                    {SITE.urduName}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSideOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-200 hover:rotate-90 hover:border-saffron hover:text-saffron"
              >
                <X size={18} />
              </button>
            </div>

            {/* Links */}
            <motion.nav
              className="flex-1 space-y-1.5 overflow-y-auto px-5 py-6"
              initial="hide"
              animate="show"
              variants={{
                hide: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
              }}
            >
              {links.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    variants={{
                      hide: { opacity: 0, x: -18 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.35, ease: "easeOut" },
                      },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setSideOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-2xl uppercase tracking-wider transition-all duration-200 hover:bg-saffron hover:pl-6 hover:text-charcoal ${
                        active ? "bg-saffron text-charcoal" : "text-cream/85"
                      }`}
                    >
                      {link.label}
                      <span className="font-sans text-xs opacity-50">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>

            {/* Footer info */}
            <div className="space-y-4 border-t border-cream/10 p-5">
              <p className="font-urdu text-lg leading-loose text-saffron-light">
                {SITE.urduName}
              </p>
              <div className="space-y-2 text-xs text-cream/70">
                <p className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0 text-saffron" />
                  {SITE.address}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={14} className="shrink-0 text-saffron" />
                  {SITE.hours}
                </p>
                <a
                  href={SITE.phoneTel}
                  className="flex items-center gap-2 transition-colors hover:text-saffron-light"
                >
                  <Phone size={14} className="shrink-0 text-saffron" />
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-2 pt-1">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
                >
                  <InstagramIcon size={16} />
                </a>
                <a
                  href={waLink("Assalam o Alaikum! I want to place an order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
                >
                  <WhatsAppIcon size={16} />
                </a>
                <a
                  href={SITE.phoneTel}
                  aria-label="Call us"
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
                >
                  <Phone size={16} />
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

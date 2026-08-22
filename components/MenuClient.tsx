"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import { categories, menuItems } from "@/data/menu";

const tabs = ["All", ...categories.map((c) => c.name)] as const;
type Tab = (typeof tabs)[number];

export default function MenuClient() {
  const [active, setActive] = useState<Tab>("All");

  // Support deep links like /menu#biryani.
  // Client-only read: window.location.hash does not exist during SSR,
  // so this must run after mount to avoid a hydration mismatch.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const match = categories.find((c) => c.slug === hash);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setActive(match.name);
  }, []);

  const visible = useMemo(
    () =>
      active === "All"
        ? menuItems
        : menuItems.filter((m) => m.category === active),
    [active]
  );

  return (
    <section className="py-10 md:py-14">
      {/* Category tabs */}
      <div className="sticky top-16 z-30 border-b border-charcoal/10 bg-cream/90 py-3 backdrop-blur-md md:top-20">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 sm:justify-center sm:px-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                active === tab
                  ? "border-forest bg-forest text-cream shadow-lg shadow-forest/25"
                  : "border-charcoal/15 bg-white text-charcoal/65 hover:border-saffron hover:text-charcoal"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Items grid */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
          {visible.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
              className="h-full"
            >
              <MenuCard item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

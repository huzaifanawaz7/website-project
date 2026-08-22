"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { formatPKR } from "@/lib/site";
import { useStore } from "@/context/StoreContext";
import type { MenuItem } from "@/data/menu";

export default function MenuCard({ item }: { item: MenuItem }) {
  const { addItem, setCartOpen } = useStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron/60 hover:shadow-xl hover:shadow-charcoal/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.img}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {item.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream ${
              item.tag === "Spicy" ? "bg-chili" : "bg-forest"
            }`}
          >
            {item.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold leading-snug">{item.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal/65">
          {item.desc}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-2xl tracking-wide text-forest">
            {formatPKR(item.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            onDoubleClick={handleAdd}
            aria-label={`Add ${item.name} to your order`}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
              added
                ? "bg-saffron text-charcoal"
                : "bg-forest text-cream hover:bg-saffron hover:text-charcoal"
            }`}
          >
            {added ? (
              <>
                <Check size={15} />
                Added
              </>
            ) : (
              <>
                <Plus size={15} />
                Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick view of cart when item added */}
      {added && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="border-t border-charcoal/10 bg-cream-dark/60 py-2 text-xs font-semibold text-forest transition-colors hover:bg-saffron/20"
        >
          Tap here to review your order →
        </button>
      )}
    </article>
  );
}

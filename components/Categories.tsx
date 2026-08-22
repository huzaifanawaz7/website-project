import Link from "next/link";
import { ArrowRight, CupSoda, Drumstick, Salad, Soup } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { categories, menuItems } from "@/data/menu";

const icons = {
  Biryani: Drumstick,
  Pulao: Soup,
  Sides: Salad,
  Drinks: CupSoda,
} as const;

export default function Categories() {
  return (
    <section id="categories" className="pattern-desi scroll-mt-20 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="What We Serve"
          title="Explore The Menu"
          sub="Four simple categories, zero compromise on taste."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {categories.map((cat, i) => {
            const Icon = icons[cat.name];
            const count = menuItems.filter((m) => m.category === cat.name).length;
            return (
              <Reveal key={cat.slug} delay={i * 0.08} className="h-full">
                <Link
                  href={`/menu#${cat.slug}`}
                  className="group flex h-full flex-col items-center rounded-2xl border border-charcoal/10 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron hover:shadow-xl hover:shadow-charcoal/10 md:p-8"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest/10 text-forest transition-colors duration-300 group-hover:bg-saffron/25 group-hover:text-chili md:h-16 md:w-16">
                    <Icon size={28} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">
                    {cat.name}
                  </h3>
                  <p className="mt-1 hidden text-sm text-charcoal/60 sm:block">
                    {cat.blurb}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                    {count} items
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-chili"
                    />
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

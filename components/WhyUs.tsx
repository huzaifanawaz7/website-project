import { ChefHat, Flame, UtensilsCrossed, Wallet } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: Wallet,
    title: "Budget Friendly",
    text: "Restaurant taste at street prices. A full plate costs less than a fast-food burger.",
  },
  {
    icon: Flame,
    title: "Freshly Prepared",
    text: "Cooked fresh every day in small degs — never sitting around for hours.",
  },
  {
    icon: UtensilsCrossed,
    title: "Generous Portions",
    text: "One plate that actually fills you up. No shortcuts, no skimpy scoops.",
  },
  {
    icon: ChefHat,
    title: "Authentic Desi Taste",
    text: "Original Karachi-style masala, layered rice and masala aloo — the proper way.",
  },
];

export default function WhyUs() {
  return (
    <section className="pattern-desi bg-forest py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          kicker="Why Karachi Naseeb"
          title="Biryani You Can Trust"
          sub="Four reasons thousands of plates have left our counter happy."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-cream/15 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron/60 hover:bg-cream/5 md:p-7">
                <span className="grid h-13 w-13 place-items-center rounded-2xl bg-saffron/20 text-saffron-light">
                  <f.icon size={26} />
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-cream">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

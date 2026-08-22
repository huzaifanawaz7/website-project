import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

const points = [
  "100% halal ingredients",
  "Fresh batches through the day",
  "Honest, budget-friendly prices",
];

export default function IntroSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Image side */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-charcoal/25">
            <Image
              src="/images/food-03.jpg"
              alt="Signature biryani at Karachi Naseeb Biryani"
              width={1400}
              height={933}
              className="aspect-[4/3] w-full object-cover"
              priority
            />
            {/* Steam animation */}
            <div
              className="steam pointer-events-none absolute -top-2 left-1/2 h-14 w-24 -translate-x-1/2"
              aria-hidden="true"
            >
              <span className="left-1" />
              <span />
              <span />
            </div>
          </div>

          <div className="absolute -bottom-6 right-4 rotate-2 rounded-2xl bg-forest p-4 text-cream shadow-xl transition-transform duration-300 hover:rotate-0 md:-right-6 md:p-5">
            <p className="font-display text-3xl tracking-wide text-saffron-light md:text-4xl">
              100%
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-cream/80">
              Fresh · Halal · Hot
            </p>
          </div>
        </Reveal>

        {/* Text side */}
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-chili">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-wide md:text-5xl">
              From Karachi Ka Dega To Lahore Ki Plate
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed text-charcoal/70">
              {SITE.name} started with one belief — proper Karachi-style
              biryani should not be a luxury. {SITE.owner} brings the same
              deg-cooked masala, the same layered rice and the same generous
              hand to {SITE.address.replace(", Pakistan", "")}, at prices
              everyone can afford.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-medium">
                  <CheckCircle2 size={18} className="shrink-0 text-forest" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-display text-xl text-saffron-light">
                HN
              </span>
              <div>
                <p className="font-urdu text-lg leading-loose text-forest">
                  {SITE.ownerUrdu}
                </p>
                <p className="text-xs text-charcoal/55">
                  {SITE.owner} — Owner, {SITE.name}
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-forest px-7 py-3 text-sm font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest hover:text-cream"
            >
              Read Our Full Story →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

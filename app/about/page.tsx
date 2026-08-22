import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChefHat, Flame, UtensilsCrossed, Wallet } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story of Karachi Naseeb Biryani — authentic Karachi-style biryani, freshly prepared daily in Shabbir Town Type B, Lahore by owner Huzaifa Nawaz.",
};

const values = [
  {
    icon: Wallet,
    title: "Budget Friendly",
    text: "Fair prices so every family can enjoy proper biryani.",
  },
  {
    icon: Flame,
    title: "Fresh Daily",
    text: "Small degs through the day — biryani never sits overnight.",
  },
  {
    icon: UtensilsCrossed,
    title: "Generous Portions",
    text: "Plates that actually fill you up, every single time.",
  },
  {
    icon: ChefHat,
    title: "Authentic Taste",
    text: "Real Karachi masala, layered rice and masala aloo.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        urdu="ہماری کہانی"
        title="Our Story"
        sub="One deg, one mission — mazaydar biryani for every budget."
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/food-04.jpg"
              alt="Fresh biryani at Karachi Naseeb Biryani"
              width={1400}
              height={788}
              className="aspect-video w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 space-y-5 leading-relaxed text-charcoal/75">
            <p>
              {SITE.name} was born from a simple frustration: in this city,
              finding biryani that is both genuinely delicious and genuinely
              affordable shouldn’t be hard. Too often you get one or the other.
            </p>
            <p>
              So {SITE.owner} set up a small counter in{" "}
              {SITE.address.replace(", Pakistan", "")} with one promise — cook
              it the Karachi way, price it for everyone, and never serve a
              plate he wouldn’t eat himself. The rice is layered by hand, the
              masala is ground in-house, and every deg is finished fresh
              before service.
            </p>
            <p>
              Today, the same promise runs through everything we serve — from
              a single plate of chicken biryani to family-sized double
              portions. Come hungry, leave happy, and don’t forget the raita.
            </p>
          </div>
        </Reveal>

        {/* Owner card */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-6 rounded-3xl border border-charcoal/10 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left">
            <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-forest font-display text-4xl text-saffron-light shadow-lg">
              HN
            </span>
            <div>
              <p className="font-display text-2xl uppercase tracking-wide">
                {SITE.owner}
              </p>
              <p className="text-sm font-medium text-chili">Owner & Founder</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                “Good biryani should not be a luxury. If the taste is real,
                the price should be too.”
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="pattern-desi bg-forest py-16 text-cream md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10 text-center">
            <h2 className="font-display text-4xl uppercase tracking-wide md:text-5xl">
              What We Stand For
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-cream/15 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-saffron/60 hover:bg-cream/5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-saffron/20 text-saffron-light">
                    <v.icon size={24} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-8 py-3.5 font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-light"
            >
              Taste It Yourself — View Menu →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, ShoppingBag, Star } from "lucide-react";
import { SITE } from "@/lib/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-charcoal">
      {/* Video banner */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <video
          className="h-full w-full object-cover"
          src="/videos/banner.mp4"
          poster="/images/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Biryani being prepared"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/10 px-4 py-1.5 text-xs text-saffron-light backdrop-blur-sm md:text-sm"
          >
            <MapPin size={14} />
            Shabbir Town Type B, Lahore · Open Daily 12 PM – 8 PM
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 font-urdu text-2xl leading-loose text-saffron-light md:text-3xl"
          >
            مزیدار بریانی، ہر کسی کے بجٹ میں
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 font-display uppercase leading-[0.9] tracking-wide text-cream [text-shadow:0_4px_30px_rgba(0,0,0,0.45)]"
          >
            <span className="block text-[16vw] sm:text-7xl md:text-8xl lg:text-9xl">
              Karachi Naseeb
            </span>
            <span className="block text-[19vw] text-saffron sm:text-8xl md:text-9xl lg:text-[10rem]">
              Biryani
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg"
          >
            {SITE.tagline} Fresh from the deg, served fast and priced for
            everyone.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("featured")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-saffron/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-light hover:shadow-xl hover:shadow-saffron/40 active:translate-y-0"
            >
              <ShoppingBag size={18} />
              Order Now
            </button>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream/50 px-7 py-3 font-semibold text-cream backdrop-blur-sm transition-all duration-200 hover:border-cream hover:bg-cream hover:text-charcoal"
            >
              View Menu
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3 text-sm text-cream/80"
          >
            <span className="flex items-center gap-1" aria-label="Rated 4.8 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-saffron text-saffron" />
              ))}
            </span>
            <span className="font-semibold text-cream">4.8/5</span>
            <span>— loved by biryani lovers across Lahore</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70">
        <ChevronDown size={28} className="animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}

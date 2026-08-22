import Link from "next/link";
import { Quote, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import ReviewModal from "@/components/ReviewModal";
import { reviews, type Review } from "@/data/menu";

function Stars({ count }: { count: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-saffron text-saffron" />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="relative mx-3 w-[300px] shrink-0 rounded-2xl border border-charcoal/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-saffron/60 hover:shadow-lg md:w-[360px]">
      <span className="absolute right-4 top-4 rounded-full border border-dashed border-charcoal/25 px-2 py-0.5 text-[10px] uppercase tracking-wider text-charcoal/45">
        Sample
      </span>
      <Quote size={22} className="text-saffron" aria-hidden="true" />
      <blockquote className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal/80">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-xs font-bold text-cream">
          {review.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
        <span>
          <span className="block text-sm font-semibold">{review.name}</span>
          <span className="block text-xs text-charcoal/55">{review.area}</span>
        </span>
        <span className="ml-auto">
          <Stars count={review.stars} />
        </span>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 overflow-hidden py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading + rating summary */}
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-chili">
            Guest Reviews
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-wide md:text-5xl">
            Karachi Ka Asli Zaiqa!
          </h2>

          <div className="mt-7 inline-flex items-center gap-5 rounded-2xl border border-charcoal/10 bg-white px-6 py-4 shadow-sm">
            <span className="font-display text-6xl leading-none tracking-wide text-forest">
              4.8
            </span>
            <span className="h-10 w-px bg-charcoal/10" aria-hidden="true" />
            <span className="text-left">
              <Stars count={5} />
              <span className="mt-1 block text-xs text-charcoal/55">
                Sample rating — real customer reviews coming soon
              </span>
            </span>
          </div>
        </Reveal>
      </div>

      {/* Scrolling review rows */}
      <Reveal delay={0.1}>
        <MarqueeRow items={reviews} />
        <MarqueeRow items={[...reviews].reverse()} reverse />
      </Reveal>

      <Reveal className="mt-10 text-center">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-saffron px-8 py-3.5 font-semibold text-charcoal shadow-lg shadow-saffron/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-light"
          >
            Taste It Yourself — Order Now →
          </Link>
          <ReviewModal />
        </div>
      </Reveal>
    </section>
  );
}

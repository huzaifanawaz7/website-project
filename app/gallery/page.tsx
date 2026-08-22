import type { Metadata } from "next";
import Image from "next/image";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Food Gallery",
  description:
    "See the biryani, pulao and sides at Karachi Naseeb Biryani — fresh from the deg in Lahore.",
};

const tiles = [
  { img: "/images/food-01.jpg", caption: "Signature Chicken Biryani", cls: "aspect-[4/5]" },
  { img: "/images/food-02.jpg", caption: "Fresh From The Deg", cls: "aspect-square" },
  { img: "/images/food-03.jpg", caption: "Chicken Pulao & Yakhni", cls: "aspect-[4/3]" },
  { img: "/images/food-04.jpg", caption: "Layered Masala & Rice", cls: "aspect-[3/4]" },
  { img: "/images/hero-poster.jpg", caption: "The Perfect Plate", cls: "aspect-[4/5]" },
  { img: "/images/food-05.jpg", caption: "Straight From Our Kitchen", cls: "aspect-video" },
];

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        urdu="گیلری"
        title="Food Gallery"
        sub="A look at what comes out of our kitchen — no filters needed."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="columns-2 gap-4 md:columns-3">
          {tiles.map((tile, i) => (
            <Reveal key={tile.img + tile.caption} delay={(i % 3) * 0.08} y={20} className="mb-4 break-inside-avoid">
              <figure className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md">
                <div className={`relative w-full ${tile.cls}`}>
                  <Image
                    src={tile.img}
                    alt={tile.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-xl tracking-wide text-cream">
                    {tile.caption}
                  </p>
                  <p className="text-xs text-cream/70">Karachi Naseeb Biryani</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import MenuCard from "@/components/MenuCard";
import { menuItems } from "@/data/menu";

export default function FeaturedItems() {
  const featured = menuItems.filter((m) => m.bestseller).slice(0, 4);

  return (
    <section id="featured" className="scroll-mt-20 bg-cream-dark/60 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker="Customer Favourites"
          title="Bestselling Biryani"
          sub="The plates our customers keep coming back for — tap Add and send your order on WhatsApp."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} className="h-full">
              <MenuCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

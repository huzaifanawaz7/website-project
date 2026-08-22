import Reveal from "@/components/Reveal";

type PageBannerProps = {
  urdu: string;
  title: string;
  sub?: string;
};

export default function PageBanner({ urdu, title, sub }: PageBannerProps) {
  return (
    <section className="pattern-desi bg-forest px-4 pb-14 pt-28 text-center md:pb-16 md:pt-36">
      <Reveal>
        <p className="font-urdu text-xl leading-loose text-saffron-light">{urdu}</p>
        <h1 className="mt-1 font-display text-5xl uppercase tracking-wide text-cream md:text-6xl">
          {title}
        </h1>
        {sub && (
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream/75 md:text-base">
            {sub}
          </p>
        )}
      </Reveal>
    </section>
  );
}

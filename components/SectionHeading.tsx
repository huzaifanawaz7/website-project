import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  sub?: string;
  dark?: boolean;
};

export default function SectionHeading({
  kicker,
  title,
  sub,
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? "text-saffron-light" : "text-chili"
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-3 font-display text-4xl uppercase leading-[0.95] tracking-wide md:text-5xl ${
          dark ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 text-sm leading-relaxed md:text-base ${
            dark ? "text-cream/70" : "text-charcoal/65"
          }`}
        >
          {sub}
        </p>
      ) : null}
    </Reveal>
  );
}

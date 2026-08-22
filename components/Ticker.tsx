import { Sparkles } from "lucide-react";

const phrases = [
  "Mazaydar Biryani",
  "Har Kisi Ke Budget Mein",
  "Fresh From The Deg",
  "Shabbir Town Type B · Lahore",
  "Order On WhatsApp",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((p) => (
        <span key={p} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-xl uppercase tracking-wider md:text-2xl">
            {p}
          </span>
          <Sparkles size={16} className="shrink-0 text-charcoal/50" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div
      className="overflow-hidden border-y border-charcoal/10 bg-saffron py-3 text-forest"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}

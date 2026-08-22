import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SITE, waLink } from "@/lib/site";

const rows = [
  {
    icon: MapPin,
    label: "Address",
    value: SITE.address,
    href: SITE.directions,
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: SITE.hours,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: SITE.phoneDisplay,
    href: SITE.phoneTel,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
];

export default function LocationSection() {
  return (
    <section id="location" className="pattern-desi scroll-mt-20 bg-charcoal py-20 text-cream md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:gap-14">
        {/* Info */}
        <Reveal className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-light">
            Find Us
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-wide md:text-5xl">
            Visit Us In Lahore
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/70 md:text-base">
            Dine in, take away or get it delivered hot to your door. We are
            easy to find in Shabbir Town Type B.
          </p>

          <ul className="mt-8 space-y-5">
            {rows.map((row) => (
              <li key={row.label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cream/15 bg-cream/10 text-saffron">
                  <row.icon size={19} />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-cream/55">
                    {row.label}
                  </span>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm font-medium transition-colors hover:text-saffron-light"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium">{row.value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={SITE.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-light"
            >
              <Navigation size={16} />
              Get Directions
            </a>
            <a
              href={waLink("Assalam o Alaikum! I would like to place an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <WhatsAppIcon size={16} />
              Order on WhatsApp
            </a>
          </div>
        </Reveal>

        {/* Map */}
        <Reveal delay={0.15} className="lg:col-span-3">
          <div className="h-[380px] overflow-hidden rounded-3xl border border-cream/15 shadow-2xl shadow-black/40 lg:h-full lg:min-h-[460px]">
            <iframe
              title={`Map — ${SITE.name}, ${SITE.address}`}
              src={SITE.mapEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

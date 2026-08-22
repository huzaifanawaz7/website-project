import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Karachi Naseeb Biryani — call 0328-1280391, WhatsApp us, or visit us in Shabbir Town Type B, Lahore. Open daily 12 PM to 8 PM.",
};

const cards = [
  {
    icon: Phone,
    label: "Phone",
    value: SITE.phoneDisplay,
    href: SITE.phoneTel,
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: SITE.phoneDisplay,
    href: `https://wa.me/${SITE.whatsappNumber}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@huzaifa__nawaz",
    href: SITE.instagram,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        urdu="رابطہ"
        title="Get In Touch"
        sub="Questions, bulk orders or feedback — we reply fast on WhatsApp."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        {/* Contact cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {cards.map((card, i) => (
            <Reveal key={card.label} delay={i * 0.07} className="h-full">
              <a
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron hover:shadow-xl hover:shadow-charcoal/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest/10 text-forest transition-colors duration-300 group-hover:bg-saffron/25 group-hover:text-chili">
                  <card.icon size={22} />
                </span>
                <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                  {card.label}
                </span>
                <span className="mt-1 break-all text-sm font-semibold">
                  {card.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Form */}
          <Reveal>
            <ContactForm />
          </Reveal>

          {/* Hours + address card */}
          <Reveal delay={0.1}>
            <div className="pattern-desi flex h-full flex-col justify-center rounded-3xl bg-forest p-8 text-cream md:p-10">
              <h2 className="font-display text-3xl uppercase tracking-wide md:text-4xl">
                Visit The Shop
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cream/15 bg-cream/10 text-saffron">
                    <Clock size={17} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-cream/55">
                      Opening Hours
                    </span>
                    <span className="font-medium">{SITE.hours}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cream/15 bg-cream/10 text-saffron">
                    <InstagramIcon size={17} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-cream/55">
                      Follow Us
                    </span>
                    <a
                      href={SITE.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium transition-colors hover:text-saffron-light"
                    >
                      @huzaifa__nawaz on Instagram
                    </a>
                  </span>
                </li>
              </ul>
              <p className="mt-8 font-urdu text-lg leading-loose text-saffron-light">
                {SITE.urduName}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal className="mt-12">
          <div className="h-[400px] overflow-hidden rounded-3xl border border-charcoal/10 shadow-xl">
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
      </section>
    </>
  );
}

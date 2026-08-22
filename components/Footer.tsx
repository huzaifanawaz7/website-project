import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { SITE, waLink } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep pb-24 pt-14 text-cream/75 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-saffron font-display text-xl text-forest">
                KN
              </span>
              <span className="leading-none">
                <span className="block font-display text-lg tracking-wider text-cream">
                  KARACHI NASEEB
                </span>
                <span className="mt-1 block font-urdu text-[11px] leading-none text-saffron-light">
                  {SITE.urduName}
                </span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              {SITE.tagline} Authentic Karachi-style biryani, freshly prepared
              daily in Lahore.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={waLink("Assalam o Alaikum! I want to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
              >
                <WhatsAppIcon size={16} />
              </a>
              <a
                href={SITE.phoneTel}
                aria-label="Call us"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-all duration-200 hover:border-saffron hover:bg-saffron hover:text-charcoal"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-display text-xl uppercase tracking-wider text-cream">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors duration-200 hover:text-saffron-light"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-cream">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-saffron" />
                {SITE.address}
              </li>
              <li>
                <a
                  href={SITE.phoneTel}
                  className="flex items-center gap-2.5 transition-colors hover:text-saffron-light"
                >
                  <Phone size={15} className="shrink-0 text-saffron" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 break-all transition-colors hover:text-saffron-light"
                >
                  <Mail size={15} className="shrink-0 text-saffron" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-cream">
              Timing
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="shrink-0 text-saffron" />
                Monday – Sunday
              </li>
              <li className="pl-7 font-medium text-cream">
                12:00 PM – 8:00 PM
              </li>
              <li className="pl-7 text-xs text-cream/55">
                Dine-in · Takeaway · Delivery
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-cream/10 pt-6 text-xs text-cream/55 md:flex-row">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p>
            Owner: <span className="text-cream/80">{SITE.owner}</span> ·
            Shabbir Town Type B, Lahore
          </p>
        </div>
      </div>
    </footer>
  );
}

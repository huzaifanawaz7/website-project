import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waLink } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Assalam o Alaikum! I want to place an order.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="group fixed bottom-24 right-4 z-40 md:bottom-6"
    >
      <span
        className="absolute inset-0 animate-ping rounded-full bg-wa opacity-25"
        aria-hidden="true"
      />
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-xl shadow-green-900/30 transition-transform duration-200 group-hover:scale-110">
        <WhatsAppIcon size={26} />
      </span>
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-charcoal px-3 py-1.5 text-xs text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
        Order on WhatsApp
      </span>
    </a>
  );
}

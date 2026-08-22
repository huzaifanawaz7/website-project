"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waLink } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm placeholder:text-charcoal/40 transition-all duration-200 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/50";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Assalam o Alaikum! Message from the website:",
      "",
      message.trim(),
      "",
      `— ${name.trim()} (${phone.trim()})`,
    ].join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-3xl border border-charcoal/10 bg-white p-6 shadow-sm md:p-8"
    >
      <h2 className="font-display text-3xl uppercase tracking-wide">
        Send A Message
      </h2>
      <p className="mt-1 text-sm text-charcoal/60">
        Fill this in and it opens straight in WhatsApp — no accounts needed.
      </p>

      <div className="mt-6 flex-1 space-y-3">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name *"
          aria-label="Your name"
          className={inputClass}
        />
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your phone number *"
          aria-label="Your phone number"
          className={inputClass}
        />
        <textarea
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your message — bulk order, feedback, question... *"
          aria-label="Your message"
          rows={5}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-wa py-3.5 font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
      >
        <WhatsAppIcon size={18} />
        Send via WhatsApp
      </button>
    </form>
  );
}

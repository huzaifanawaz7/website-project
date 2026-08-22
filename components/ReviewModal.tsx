"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, PenLine, Star, X } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 transition-all duration-200 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/50";

export default function ReviewModal() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = hover || rating;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
    const message = [
      `New review for ${SITE.name}:`,
      "",
      `Name: ${name.trim()}`,
      area.trim() ? `Area: ${area.trim()}` : null,
      `Rating: ${stars} (${rating}/5)`,
      "",
      `Review: ${text.trim()}`,
      "",
      "(sent from the website)",
    ]
      .filter((line) => line !== null)
      .join("\n");
    window.open(waLink(message), "_blank");
    setDone(true);
  };

  const close = () => {
    setOpen(false);
    // Reset shortly after the exit animation
    setTimeout(() => {
      setDone(false);
      setName("");
      setArea("");
      setRating(5);
      setText("");
    }, 400);
  };

  return (
    <>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-8 py-3 font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest hover:text-cream"
      >
        <PenLine size={17} />
        Write a Review
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[70] grid place-items-center p-4">
            <motion.div
              className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Write a review"
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-charcoal/10 bg-cream shadow-2xl"
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all duration-200 hover:rotate-90 hover:bg-cream/15 hover:text-cream"
              >
                <X size={18} />
              </button>

              {/* Header band */}
              <div className="pattern-desi bg-forest p-7 pb-8 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-saffron text-forest shadow-lg">
                  <PenLine size={24} />
                </span>
                <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-cream">
                  Share Your Experience
                </h2>
                <p className="mt-1 font-urdu text-sm leading-loose text-saffron-light">
                  آپ کی رائے ہماری طاقت ہے
                </p>
              </div>

              <div className="p-6">
                {done ? (
                  <div className="py-6 text-center">
                    <CheckCircle2 size={52} className="mx-auto text-forest" />
                    <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">
                      Shukriya!
                    </h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-charcoal/65">
                      Your review was sent on WhatsApp. After a quick check,
                      it will be added to the website.
                    </p>
                    <button
                      type="button"
                      onClick={close}
                      className="mt-6 w-full rounded-xl bg-forest py-3 text-sm font-semibold text-cream transition-all duration-200 hover:bg-saffron hover:text-charcoal"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-3">
                    {/* Star picker */}
                    <div className="flex flex-col items-center gap-1 pb-1">
                      <div
                        className="flex items-center gap-1.5"
                        onMouseLeave={() => setHover(0)}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHover(star)}
                            aria-label={`Rate ${star} out of 5`}
                            className="transition-transform duration-150 hover:scale-125 active:scale-110"
                          >
                            <Star
                              size={32}
                              className={
                                star <= active
                                  ? "fill-saffron text-saffron"
                                  : "text-charcoal/25"
                              }
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-charcoal/55">
                        {active === 5 && "Outstanding!"}
                        {active === 4 && "Great!"}
                        {active === 3 && "Good"}
                        {active === 2 && "Not great"}
                        {active === 1 && "Poor"}
                      </span>
                    </div>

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
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="Your area (e.g., Shabbir Town)"
                      aria-label="Your area"
                      className={inputClass}
                    />
                    <textarea
                      required
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="How was the biryani? *"
                      aria-label="Your review"
                      rows={4}
                      maxLength={300}
                      className={`${inputClass} resize-none`}
                    />

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-wa py-3.5 font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
                    >
                      Send Review on WhatsApp
                    </button>
                    <p className="text-center text-xs text-charcoal/50">
                      Opens WhatsApp with your review pre-filled — nothing is
                      posted automatically.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

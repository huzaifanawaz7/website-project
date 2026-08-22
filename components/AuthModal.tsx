"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Eye, EyeOff, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { useStore } from "@/context/StoreContext";

type AuthMode = "signin" | "signup";

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 transition-all duration-200 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/50";

function AuthForm({ initialTab }: { initialTab: AuthMode }) {
  const [tab, setTab] = useState<AuthMode>(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 size={52} className="mx-auto text-forest" />
        <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">
          Shukriya!
        </h3>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-charcoal/65">
          This is a demo preview — online accounts are coming soon. Meanwhile,
          orders work instantly on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Tabs */}
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-charcoal/5 p-1">
        {(["signin", "signup"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full py-2 text-sm font-semibold transition-all duration-200 ${
              tab === t
                ? "bg-forest text-cream shadow"
                : "text-charcoal/60 hover:text-charcoal"
            }`}
          >
            {t === "signin" ? "Sign In" : "Sign Up"}
          </button>
        ))}
      </div>

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        {tab === "signup" && (
          <input
            type="text"
            required
            placeholder="Full name"
            aria-label="Full name"
            className={inputClass}
          />
        )}
        <input
          type="email"
          required
          placeholder="Email address"
          aria-label="Email address"
          className={inputClass}
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            placeholder="Password"
            aria-label="Password"
            className={`${inputClass} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/45 transition-colors hover:text-charcoal"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-forest py-3 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron hover:text-charcoal hover:shadow-lg active:translate-y-0"
        >
          {tab === "signin" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-charcoal/50">
        Demo only — no data is stored or sent anywhere.
      </p>
    </>
  );
}

export default function AuthModal() {
  const { authOpen, setAuthOpen } = useStore();

  useEffect(() => {
    if (!authOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [authOpen, setAuthOpen]);

  return (
    <AnimatePresence>
      {authOpen && (
        <div className="fixed inset-0 z-[70] grid place-items-center p-4">
          <motion.div
            className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setAuthOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={authOpen === "signup" ? "Sign up" : "Sign in"}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-charcoal/10 bg-cream shadow-2xl"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <button
              type="button"
              onClick={() => setAuthOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all duration-200 hover:rotate-90 hover:bg-cream/15 hover:text-cream"
            >
              <X size={18} />
            </button>

            {/* Header band */}
            <div className="pattern-desi bg-forest p-7 pb-8 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-saffron font-display text-2xl text-forest shadow-lg">
                KN
              </span>
              <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-cream">
                {authOpen === "signup" ? "Join The Family" : "Welcome Back"}
              </h2>
              <p className="mt-1 font-urdu text-sm leading-loose text-saffron-light">
                {SITE.urduName}
              </p>
            </div>

            <div className="p-6">
              {/* Keyed by authOpen so tab/done state resets on every open */}
              <AuthForm key={authOpen} initialTab={authOpen} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

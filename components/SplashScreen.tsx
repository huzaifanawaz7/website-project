"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/site";

export default function SplashScreen() {
  const pathname = usePathname();
  const [splash, setSplash] = useState({ show: true, duration: 2300 });
  const isFirstLoad = useRef(true);

  useEffect(() => {
    // Show the branded splash on first load and on every page change,
    // then reveal the page underneath.
    const duration = isFirstLoad.current ? 2300 : 1300;
    isFirstLoad.current = false;
    setSplash({ show: true, duration });
    const timer = setTimeout(
      () => setSplash((s) => ({ ...s, show: false })),
      duration
    );
    return () => clearTimeout(timer);
  }, [pathname]);

  const { show, duration } = splash;

  // Lock scrolling while the splash covers the screen
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          className="pattern-desi fixed inset-0 z-[100] grid place-items-center bg-forest-deep"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden={show ? undefined : "true"}
        >
          <motion.div
            className="px-6 text-center"
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Logo mark with steam */}
            <div className="relative mx-auto w-fit">
              <div
                className="steam pointer-events-none absolute -top-9 left-1/2 h-10 w-16 -translate-x-1/2"
                aria-hidden="true"
              >
                <span className="left-1" />
                <span />
                <span />
              </div>
              <span className="grid h-24 w-24 place-items-center rounded-full bg-saffron font-display text-5xl text-forest shadow-2xl shadow-black/40 md:h-28 md:w-28">
                KN
              </span>
            </div>

            <h1 className="mt-7 font-display uppercase leading-[0.9] tracking-wide text-cream">
              <span className="block text-4xl md:text-6xl">Karachi Naseeb</span>
              <span className="block text-6xl text-saffron md:text-8xl">
                Biryani
              </span>
            </h1>

            <p className="mt-4 font-urdu text-xl leading-loose text-saffron-light md:text-2xl">
              {SITE.urduName}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-cream/60">
              Mazaydar Biryani · Har Kisi Ke Budget Mein
            </p>

            {/* Loading bar */}
            <div className="mx-auto mt-8 h-[3px] w-52 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full rounded-full bg-saffron"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: (duration - 400) / 1000,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

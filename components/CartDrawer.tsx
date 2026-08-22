"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Banknote,
  Check,
  Copy,
  ImagePlus,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { formatPKR, waLink } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-cream px-4 py-2.5 text-sm placeholder:text-charcoal/40 transition-all duration-200 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/50";

type PaymentMethod = "cod" | "jazzcash";

async function fileToPngBlob(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
      "image/png"
    )
  );
}

type ShareResult = "shared" | "cancelled" | "unsupported";

type ShareNavigator = Navigator & {
  canShare?: (data: ShareData) => boolean;
  share?: (data: ShareData) => Promise<void>;
};

async function shareViaSheet(
  message: string,
  file: File
): Promise<ShareResult> {
  if (typeof navigator === "undefined") return "unsupported";
  const nav = navigator as ShareNavigator;
  try {
    if (!nav.share || !nav.canShare?.({ files: [file] })) {
      return "unsupported";
    }
    await nav.share({ files: [file], text: message });
    return "shared";
  } catch (err) {
    return (err as DOMException)?.name === "AbortError"
      ? "cancelled"
      : "unsupported";
  }
}

/* Upload the screenshot and return a viewable link, or null on failure */
async function uploadShot(file: File): Promise<string | null> {
  try {
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    if (!res.ok) return null;
    const data = (await res.json()) as { url?: string };
    return typeof data.url === "string" ? data.url : null;
  } catch {
    return null;
  }
}

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartDetails,
    cartCount,
    cartTotal,
    setQty,
    removeItem,
    clearCart,
  } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [payment, setPayment] = useState<PaymentMethod | null>(null);
  const [jazzRef, setJazzRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [shot, setShot] = useState<File | null>(null);
  const [shotPreview, setShotPreview] = useState("");
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!cartOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, setCartOpen]);

  const removeShot = () => {
    if (shotPreview) URL.revokeObjectURL(shotPreview);
    setShot(null);
    setShotPreview("");
  };

  const onShotChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (shotPreview) URL.revokeObjectURL(shotPreview);
    setShot(f);
    setShotPreview(URL.createObjectURL(f));
    setError("");
  };

  const finishOrder = () => {
    clearCart();
    setCartOpen(false);
    setPayment(null);
    setJazzRef("");
    removeShot();
  };

  const sendOrder = async () => {
    setNotice("");
    if (!name.trim() || !phone.trim()) {
      setError("Please add your name and phone number.");
      return;
    }
    if (!payment) {
      setError("Please choose a payment method to proceed.");
      return;
    }
    if (payment === "jazzcash" && !shot) {
      setError(
        "Please attach your JazzCash payment screenshot to confirm the transaction."
      );
      return;
    }
    setError("");

    const lines = cartDetails.map(
      (d) => `• ${d.item.name} x${d.qty} — ${formatPKR(d.item.price * d.qty)}`
    );
    const header = [
      "Assalam o Alaikum! New order for Karachi Naseeb Biryani:",
      "",
      ...lines,
      "",
      `Total: ${formatPKR(cartTotal)}`,
      "",
    ];
    const footer = [
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      address.trim() ? `Address: ${address.trim()}` : "Pickup from shop",
      "",
      "(Sent from the Karachi Naseeb Biryani website)",
    ];

    /* Cash on Delivery — plain WhatsApp deep link (no attachment needed) */
    if (payment === "cod") {
      window.open(
        waLink([...header, "Payment: Cash on Delivery", ...footer].join("\n")),
        "_blank"
      );
      finishOrder();
      return;
    }

    const payLines = [
      "Payment: JazzCash — Shah Nawaz Khan (0300-7846391)",
      ...(jazzRef.trim() ? [`Transaction ID: ${jazzRef.trim()}`] : []),
    ];
    const fullMessage = [
      ...header,
      ...payLines,
      "Payment screenshot: attached below",
      ...footer,
    ].join("\n");

    /* Preferred path — native share sheet carries text + screenshot together */
    if (shot) {
      const result = await shareViaSheet(fullMessage, shot);
      if (result === "shared") {
        finishOrder();
        return;
      }
      if (result === "cancelled") {
        setNotice(
          "Share cancelled — your order is still here whenever you're ready."
        );
        return;
      }
      /* unsupported → clipboard fallback below */
    }

    /* Fallback path — upload for a link that travels inside the message */
    let shotNote = "";
    if (shot) {
      const url = await uploadShot(shot);
      if (url) {
        shotNote = `Payment screenshot: ${url}`;
      } else {
        try {
          const blob =
            shot.type === "image/png" ? shot : await fileToPngBlob(shot);
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": blob }),
          ]);
          shotNote = "Payment screenshot: pasted in this chat";
        } catch {
          shotNote =
            "Payment screenshot: I will attach it manually in this chat";
        }
      }
    }

    window.open(
      waLink([...header, ...payLines, shotNote, ...footer].join("\n")),
      "_blank"
    );
    finishOrder();
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed right-0 top-0 z-[61] flex h-dvh w-[92vw] max-w-md flex-col bg-cream"
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between bg-forest p-5 text-cream">
              <div>
                <p className="font-display text-2xl uppercase tracking-wider">
                  Your Order
                </p>
                <p className="text-xs text-cream/70">
                  {cartCount} item{cartCount === 1 ? "" : "s"}
                  {cartTotal > 0 && <> · {formatPKR(cartTotal)}</>}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close order panel"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all duration-200 hover:rotate-90 hover:bg-cream/15 hover:text-cream"
              >
                <X size={18} />
              </button>
            </div>

            {cartDetails.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <ShoppingBag size={48} className="text-charcoal/20" />
                <p className="font-display text-2xl uppercase tracking-wide">
                  Your Order Is Empty
                </p>
                <p className="max-w-xs text-sm text-charcoal/60">
                  Add some biryani — you know you want to.
                </p>
                <Link
                  href="/menu"
                  onClick={() => setCartOpen(false)}
                  className="mt-3 rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-cream transition-all duration-200 hover:bg-saffron hover:text-charcoal"
                >
                  Browse The Menu
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto overscroll-contain">
                {/* Items */}
                <div className="space-y-4 p-5">
                  {cartDetails.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-2xl border border-charcoal/10 bg-white p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-charcoal/55">
                          {formatPKR(item.price)} each
                        </p>
                        <div className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-charcoal/15 px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="grid h-6 w-6 place-items-center rounded-full transition-colors hover:bg-charcoal/10"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="grid h-6 w-6 place-items-center rounded-full transition-colors hover:bg-saffron/30"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <span className="whitespace-nowrap text-sm font-bold text-forest">
                          {formatPKR(item.price * qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-charcoal/35 transition-colors hover:text-chili"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Checkout */}
                <div className="space-y-3 border-t border-charcoal/10 bg-white px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Subtotal</span>
                    <span className="font-display text-2xl tracking-wide text-forest">
                      {formatPKR(cartTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-charcoal/55">
                    Choose a payment method, then send your order on WhatsApp
                    to confirm.
                  </p>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    aria-label="Your name"
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number *"
                    aria-label="Phone number"
                    className={inputClass}
                  />
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery address (leave empty for pickup)"
                    aria-label="Delivery address"
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />

                  {/* Payment method */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/55">
                      Payment Method *
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPayment("cod")}
                        aria-pressed={payment === "cod"}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 px-3 py-3 transition-all duration-200 ${
                          payment === "cod"
                            ? "border-saffron bg-saffron/10 shadow-sm"
                            : "border-charcoal/15 bg-cream hover:border-saffron/50"
                        }`}
                      >
                        <Banknote
                          size={20}
                          className={
                            payment === "cod" ? "text-chili" : "text-charcoal/60"
                          }
                        />
                        <span className="text-sm font-semibold leading-tight">
                          Cash on Delivery
                        </span>
                        <span className="text-[11px] leading-tight text-charcoal/55">
                          Pay when it arrives
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayment("jazzcash")}
                        aria-pressed={payment === "jazzcash"}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 px-3 py-3 transition-all duration-200 ${
                          payment === "jazzcash"
                            ? "border-saffron bg-saffron/10 shadow-sm"
                            : "border-charcoal/15 bg-cream hover:border-saffron/50"
                        }`}
                      >
                        <Smartphone
                          size={20}
                          className={
                            payment === "jazzcash"
                              ? "text-chili"
                              : "text-charcoal/60"
                          }
                        />
                        <span className="text-sm font-semibold leading-tight">
                          JazzCash
                        </span>
                        <span className="text-[11px] leading-tight text-charcoal/55">
                          Pay in advance
                        </span>
                      </button>
                    </div>

                    {/* JazzCash details */}
                    <AnimatePresence initial={false}>
                      {payment === "jazzcash" && (
                        <motion.div
                          key="jazzcash-details"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 rounded-xl border border-saffron/50 bg-saffron/10 p-3">
                            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                              Send payment to
                            </p>
                            <div className="mt-1.5 flex items-end justify-between gap-2">
                              <div>
                                <p className="text-[11px] text-charcoal/55">
                                  Account Title
                                </p>
                                <p className="text-sm font-semibold">
                                  Shah Nawaz Khan
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-[11px] text-charcoal/55">
                                  JazzCash Number
                                </p>
                                <p className="font-display text-xl tracking-wide text-forest">
                                  0300-7846391
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText("03007846391");
                                  setCopied(true);
                                  setTimeout(() => setCopied(false), 1500);
                                }}
                                aria-label="Copy JazzCash number"
                                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-charcoal/15 text-charcoal/60 transition-all duration-200 hover:border-saffron hover:bg-saffron/15 hover:text-charcoal"
                              >
                                {copied ? (
                                  <Check size={14} className="text-forest" />
                                ) : (
                                  <Copy size={14} />
                                )}
                              </button>
                            </div>
                            <input
                              type="text"
                              value={jazzRef}
                              onChange={(e) => setJazzRef(e.target.value)}
                              placeholder="Transaction ID after paying (optional)"
                              aria-label="JazzCash transaction ID"
                              className={`${inputClass} mt-2.5 bg-white`}
                            />

                            {/* Payment screenshot (required) */}
                            <input
                              ref={fileRef}
                              type="file"
                              accept="image/*"
                              onChange={onShotChange}
                              className="hidden"
                              aria-label="JazzCash payment screenshot"
                            />
                            {shot ? (
                              <div className="mt-2.5 flex items-center gap-2.5 rounded-xl border border-forest/25 bg-white p-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={shotPreview}
                                  alt="Payment screenshot preview"
                                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-semibold">
                                    {shot.name}
                                  </p>
                                  <p className="flex items-center gap-1 text-[11px] font-medium text-forest">
                                    <Check size={11} /> Screenshot attached
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={removeShot}
                                  aria-label="Remove payment screenshot"
                                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-charcoal/15 text-charcoal/50 transition-all duration-200 hover:border-chili hover:text-chili"
                                >
                                  <X size={13} />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => fileRef.current?.click()}
                                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-charcoal/25 bg-white px-3 py-3 text-sm font-semibold text-charcoal/60 transition-all duration-200 hover:border-saffron hover:bg-saffron/10 hover:text-charcoal"
                              >
                                <ImagePlus size={17} className="text-chili" />
                                Attach Payment Screenshot *
                              </button>
                            )}

                            <p className="mt-1.5 text-[11px] leading-relaxed text-charcoal/55">
                              Pay first, then attach the screenshot of your
                              payment — your order details and screenshot are
                              sent together. On the next screen choose
                              WhatsApp, then our chat.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-chili" role="alert">
                      {error}
                    </p>
                  )}
                  {notice && !error && (
                    <p className="text-xs font-medium text-forest">{notice}</p>
                  )}

                  <button
                    type="button"
                    onClick={sendOrder}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-wa py-3.5 font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
                  >
                    <WhatsAppIcon size={18} />
                    Send Order on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

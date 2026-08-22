export const SITE = {
  name: "Karachi Naseeb Biryani",
  shortName: "KNB",
  urduName: "کراچی نصیب بریانی",
  tagline: "Mazaydar Biryani, Har Kisi Ke Budget Mein.",
  owner: "Huzaifa Nawaz",
  ownerUrdu: "حذیفہ نواز",
  address: "Shabbir Town Type B, Lahore, Pakistan",
  phoneDisplay: "0328-1280391",
  phoneTel: "tel:+923281280391",
  whatsappNumber: "923281280391",
  email: "huzaifanawaz407@gmail.com",
  instagram:
    "https://www.instagram.com/huzaifa__nawaz?igsh=bzQwN3ZzNGgyMmJv",
  hours: "Open Daily · 12:00 PM – 8:00 PM",
  mapEmbed:
    "https://www.google.com/maps?q=Shabbir%20Town%20Type%20B%2C%20Lahore%2C%20Pakistan&z=15&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Shabbir+Town+Type+B,+Lahore,+Pakistan",
};

export function formatPKR(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

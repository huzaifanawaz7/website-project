import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Noto_Nastaliq_Urdu, Poppins } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import AuthModal from "@/components/AuthModal";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileOrderBar from "@/components/MobileOrderBar";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-nastaliq",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default:
      "Karachi Naseeb Biryani — Mazaydar Biryani, Har Kisi Ke Budget Mein",
    template: "%s | Karachi Naseeb Biryani",
  },
  description:
    "Authentic Karachi-style biryani in Shabbir Town Type B, Lahore. Freshly prepared, generous portions and budget-friendly prices. Order now on WhatsApp.",
  keywords: [
    "biryani Lahore",
    "Karachi biryani",
    "chicken biryani",
    "beef biryani",
    "pulao",
    "Shabbir Town",
    "Karachi Naseeb Biryani",
  ],
  openGraph: {
    title: "Karachi Naseeb Biryani",
    description: "Mazaydar Biryani, Har Kisi Ke Budget Mein. Lahore.",
    type: "website",
    images: ["/images/hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#174A32",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${bebas.variable} ${poppins.variable} ${nastaliq.variable} min-h-full bg-cream font-sans text-charcoal antialiased`}
      >
        <StoreProvider>
          <SplashScreen />
          <Navbar />
          <Sidebar />
          <AuthModal />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
          <MobileOrderBar />
        </StoreProvider>
      </body>
    </html>
  );
}

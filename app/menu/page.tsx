import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import MenuClient from "@/components/MenuClient";

export const metadata: Metadata = {
  title: "Menu & Prices",
  description:
    "Full menu of Karachi Naseeb Biryani — chicken and beef biryani, pulao, raita, salad, chutney and cold drinks. Budget-friendly prices in Lahore.",
};

export default function MenuPage() {
  return (
    <>
      <PageBanner
        urdu="مینو"
        title="Our Menu"
        sub="Budget-friendly prices, generous portions. Add items to your order and send it on WhatsApp."
      />
      <MenuClient />
    </>
  );
}

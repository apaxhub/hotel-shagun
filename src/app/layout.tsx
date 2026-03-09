import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
import { MobileStickyBookingBar } from "@/components/navigation/MobileStickyBookingBar";
import { MobileBottomTabBar } from "@/components/navigation/MobileBottomTabBar";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cormorant", // keep the CSS variable name identical to prevent touching massive CSS code
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Sagun Jaipur | Near Railway Station | From ₹1,299/night",
  description: "Hotel Sagun — 50m from Jaipur Railway Station. 18 AC rooms, free continental breakfast, free parking, 2 restaurants, 24h business centre. Free cancellation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${jakarta.variable}`}>
        <div className="flex min-h-screen flex-col pb-28 lg:pb-0 relative">
          <Navbar />
          <main className="flex-1">{children}</main>
          <MobileStickyBookingBar />
          <MobileBottomTabBar />
        </div>
      </body>
    </html>
  );
}

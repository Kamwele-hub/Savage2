import type { Metadata } from "next";
import { Anton, Poppins, Fraunces } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import NavbarWithSidebar from "@/components/NavbarWithSidebar";
import Footer from "@/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["600", "700"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Savage Horizon Adventures Limited — Beyond Every Horizon",
  description:
    "Full-spectrum East African safaris, mountain hikes, coastal escapes, and cultural tours across Kenya, Tanzania, Uganda, and Southern Africa.",
  icons: {
    icon: "/images/icon-mark.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${poppins.variable} ${fraunces.variable}`}>
      <body className="font-sans bg-sand text-bush antialiased min-h-screen flex flex-col">
        <NavbarWithSidebar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

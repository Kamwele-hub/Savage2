"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  Compass,
  CalendarCheck,
  MapPin,
  Info,
  HelpCircle,
  Mail,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/", label: "Home", desc: "Overview & highlights", icon: Home },
  { href: "/book", label: "Book a Trip", desc: "Cost calculator & road route map", icon: CalendarCheck, accent: true },
  { href: "/destinations", label: "Destinations", desc: "12 parks across East & Southern Africa", icon: MapPin },
  { href: "/experiences", label: "Experiences", desc: "Safaris, hikes, culture & coast", icon: Compass },
  { href: "/about", label: "About Us", desc: "Our story, mission & values", icon: Info },
  { href: "/faq", label: "Travel FAQ", desc: "Visas, seasons, packing & tips", icon: HelpCircle },
  { href: "/contact", label: "Contact", desc: "Plan a custom group itinerary", icon: Mail },
  { href: "/account", label: "Traveler Portal (MFA)", desc: "2FA-protected booking access", icon: ShieldCheck },
];

export default function NavbarWithSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Minimal Clean Top Navbar: Home + Book CTA + Sidebar Drawer Trigger */}
      <header className="sticky top-0 z-40 bg-forest/95 backdrop-blur-md border-b border-gold/25 text-sand shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 relative shrink-0 transition-transform group-hover:scale-105">
              <Image
                src="/images/logo-color.png"
                alt="Savage Horizon Adventures Limited Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg tracking-wider text-sand">
                SAVAGE HORIZON
              </div>
              <div className="text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">
                Adventures Limited
              </div>
            </div>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium text-sand/90 hover:text-gold transition"
            >
              Home
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ember hover:bg-ember-dark text-white text-sm font-semibold shadow-md transition"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book a Trip</span>
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-gold/40 text-sand hover:bg-forest-light transition"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Menu</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-bush/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-Over Navigation Sidebar Drawer */}
      <aside
        aria-label="Site navigation sidebar"
        className={`fixed top-0 right-0 z-50 h-full w-[88vw] max-w-sm bg-forest text-sand shadow-2xl border-l border-gold/30 flex flex-col transform transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/20">
          <div className="flex items-center gap-3">
            <img src="/images/logo-color.png" alt="Logo" className="w-10 h-10 object-contain" />
            <div>
              <div className="font-display text-base tracking-wider">SAVAGE HORIZON</div>
              <div className="font-serif italic text-xs text-gold">Beyond Every Horizon.</div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="p-2 rounded-full hover:bg-forest-light text-sand/80 hover:text-gold transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition group ${
                  item.accent
                    ? "bg-ember text-white hover:bg-ember-dark shadow-md"
                    : active
                    ? "bg-forest-light text-gold border border-gold/30"
                    : "hover:bg-forest-light/80 text-sand"
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    item.accent ? "bg-white/15" : "bg-bush/40 text-gold"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{item.label}</div>
                  <div
                    className={`text-xs truncate ${
                      item.accent ? "text-white/85" : "text-sand/65"
                    }`}
                  >
                    {item.desc}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 transition-transform" />
              </Link>
            );
          })}
        </nav>

        <div className="px-6 py-4 border-t border-gold/20 bg-forest-dark text-xs text-sand/75">
          <div className="font-semibold text-gold mb-1">Nairobi HQ · East Africa & Beyond</div>
          <div>Open daily · WhatsApp & Email support</div>
        </div>
      </aside>
    </>
  );
}

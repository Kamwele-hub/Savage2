import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BRAND_SWATCHES = [
  { name: "Savage Forest", hex: "#0E3B2E", role: "Primary Dark · Trust & Canopy" },
  { name: "Sunset Ember", hex: "#E8651A", role: "Primary Accent · Energy & Sky" },
  { name: "Horizon Gold", hex: "#F6B731", role: "Primary Accent · Warmth & Joy" },
  { name: "Savanna Sand", hex: "#F5E9D2", role: "Neutral · Clean Canvas" },
  { name: "Kilimanjaro Clay", hex: "#A8421B", role: "Secondary · Earth & Peaks" },
  { name: "Midnight Bush", hex: "#17201C", role: "Neutral · Crisp Legibility" },
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
            Our Story & Identity
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-3">
            ABOUT SAVAGE HORIZON
          </h1>
          <p className="font-serif italic text-xl text-ember mb-4">Beyond Every Horizon.</p>
          <p className="text-sm sm:text-base text-bush-soft leading-relaxed mb-4">
            <strong>Savage Horizon Adventures Limited</strong> is an East African full-spectrum tour
            and safari company founded to make extraordinary travel genuinely accessible. We believe
            the savanna, the mountains, and the coast belong to everyone—local and international
            guests, families, solo explorers, seniors, and travelers from every walk of life.
          </p>
          <p className="text-sm text-bush-soft leading-relaxed mb-6">
            Every detail of our visual identity tells that story: the circular passport-seal emblem
            evokes official expedition stamps; the winding road guides travelers safely toward a
            golden sunrise; the flat-topped Kilimanjaro peak and acacia tree anchor us in East
            Africa; and the three birds in flight symbolize freedom and shared adventure.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ember hover:bg-ember-dark text-white font-semibold text-sm shadow transition"
          >
            <span>Plan your trip with us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <img
            src="/images/logo-color.png"
            alt="Savage Horizon Adventures Limited Official Logo"
            className="w-64 h-64 object-contain drop-shadow-xl"
          />
          <p className="text-xs text-bush-soft mt-3 text-center">
            Official 512 × 512 Circular Passport-Seal Emblem
          </p>
        </div>
      </div>

      {/* Brand Color Palette Section */}
      <div className="bg-white rounded-3xl p-8 border border-sand-dark shadow-sm">
        <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
          Visual Identity
        </div>
        <h2 className="font-display text-3xl text-forest tracking-wide mb-6">
          OFFICIAL BRAND COLOUR PALETTE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRAND_SWATCHES.map((s) => (
            <div key={s.hex} className="rounded-2xl overflow-hidden border border-sand-dark">
              <div className="h-20 w-full" style={{ backgroundColor: s.hex }} />
              <div className="p-4 bg-sand-light">
                <div className="font-bold text-forest text-sm">{s.name}</div>
                <div className="font-mono text-xs font-bold text-clay">{s.hex}</div>
                <div className="text-xs text-bush-soft mt-0.5">{s.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

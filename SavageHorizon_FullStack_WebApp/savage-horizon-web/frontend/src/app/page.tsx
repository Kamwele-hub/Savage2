import Link from "next/link";
import {
  Compass,
  Mountain,
  Trees,
  Users,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Car,
} from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";

const PILLARS = [
  {
    icon: Trees,
    title: "Big Five Safaris",
    desc: "Maasai Mara, Amboseli, Tsavo, Serengeti & Samburu in custom 4×4 pop-up roof Land Cruisers.",
  },
  {
    icon: Mountain,
    title: "Alpine & Trail Hikes",
    desc: "Guided treks up Mount Kilimanjaro, Mount Kenya’s Point Lenana, and scenic Rift Valley ridges.",
  },
  {
    icon: Compass,
    title: "Coast & Cultural Tours",
    desc: "Diani white sands, Nairobi day safaris, Maasai village storytelling, and cross-border wonders.",
  },
  {
    icon: Users,
    title: "Truly Inclusive Travel",
    desc: "Welcoming local residents, families, solo explorers, seniors, and international guests alike.",
  },
];

export default function HomePage() {
  const featured = DESTINATIONS.slice(0, 6);

  return (
    <div>
      {/* FLAGSHIP HERO USING OUR APPROVED SIGNATURE HEADER PHOTO */}
      <section className="relative bg-forest text-sand overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
          <img
            src="/images/hero-landcruiser.jpg"
            alt="Safari Land Cruiser on murram road before Mount Kilimanjaro at sunset"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(14,59,46,0.93) 0%, rgba(14,59,46,0.74) 45%, rgba(14,59,46,0.28) 78%, rgba(14,59,46,0.08) 100%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[3px] w-10 bg-gold rounded-full" />
                <span className="text-xs font-bold tracking-[0.26em] text-gold uppercase">
                  Safaris · Tours · Hikes · Culture
                </span>
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide leading-[0.98] text-white mb-2">
                SAVAGE
                <br />
                HORIZON
              </h1>
              <p className="text-sm sm:text-base font-semibold tracking-[0.3em] text-sand uppercase mb-5">
                Adventures Limited
              </p>
              <div className="inline-block px-5 py-2 rounded-full bg-ember text-white font-serif italic text-lg shadow-lg mb-5">
                Beyond Every Horizon.
              </div>
              <p className="text-sand/90 text-sm sm:text-base leading-relaxed mb-7 max-w-md">
                From sunrise game drives beneath Kilimanjaro to alpine hikes on Mount Kenya and
                white-sand retreats in Diani—we craft seamless, welcoming journeys for everyone.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ember hover:bg-ember-dark text-white font-semibold shadow-xl transition"
                >
                  <span>Plan & Calculate My Trip</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/60 text-sand hover:bg-forest-light/80 font-semibold transition"
                >
                  <span>Explore 12 Parks</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Ribbon */}
        <div className="bg-forest-dark border-t border-gold/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="font-display text-2xl sm:text-3xl text-gold">12+</div>
              <div className="text-xs text-sand/75">Iconic Parks & Peaks</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl text-gold">4×4</div>
              <div className="text-xs text-sand/75">Pop-Up Roof Land Cruisers</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl text-gold">100%</div>
              <div className="text-xs text-sand/75">Transparent Trip Calculator</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl text-gold">MFA</div>
              <div className="text-xs text-sand/75">2FA-Secured Bookings</div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE BRAND HEADER BANNER SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-2">
              Who We Are
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-forest tracking-wide mb-4">
              EVERY TRAIL. EVERY TRAVELER.
            </h2>
            <p className="text-bush-soft text-sm sm:text-base leading-relaxed mb-4">
              Savage Horizon Adventures Limited was built around a simple promise: take people
              beyond the horizon they already know—with warmth, safety, and transparent pricing.
            </p>
            <p className="text-bush-soft text-sm leading-relaxed mb-6">
              Whether you’re a Kenyan family booking a weekend escape to Amboseli, a solo hiker
              aiming for Point Lenana, or an international group pairing Maasai Mara with Zanzibar,
              our local driver-guides handle every road mile and lodge reservation.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-ember font-semibold text-sm hover:gap-3 transition-all"
            >
              <span>Read our full brand story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/40">
              <img
                src="/images/header-signature.png"
                alt="Savage Horizon Adventures Official Signature Header"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 TOURISM SPECTRUM PILLARS */}
      <section className="bg-sand-light border-y border-sand-dark py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold tracking-[0.22em] text-ember uppercase mb-1.5">
              Full-Spectrum Tourism
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-forest tracking-wide">
              ONE COMPANY. EVERY ADVENTURE.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-forest text-gold flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl text-forest tracking-wide mb-2">{p.title}</h3>
                  <p className="text-sm text-bush-soft leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
              Top Routes From Nairobi
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-forest tracking-wide">
              SIGNATURE DESTINATIONS
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest text-sand text-sm font-semibold hover:bg-forest-light transition"
          >
            <span>View all 12 destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((d) => (
            <div
              key={d.slug}
              className="bg-white rounded-2xl overflow-hidden border border-sand-dark shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="bg-forest px-5 py-4 text-sand flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-gold text-bush mb-2">
                    {d.category}
                  </span>
                  <h3 className="font-display text-2xl tracking-wide leading-tight">{d.name}</h3>
                </div>
                <span className="text-xs font-semibold text-gold shrink-0">{d.country}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-sm font-semibold text-clay mb-2">{d.tagline}</p>
                <p className="text-xs text-bush-soft leading-relaxed mb-4 flex-1">{d.description}</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-bush bg-sand-light rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-ember shrink-0" />
                    <span>{d.distanceFromNairobiKm} km</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-ember shrink-0" />
                    <span className="truncate">{d.driveDurationLabel}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-bush-soft">From</div>
                    <div className="font-display text-xl text-forest">
                      ${d.hotels[0].nightlyUsd}
                      <span className="text-xs font-sans font-normal text-bush-soft"> / night</span>
                    </div>
                  </div>
                  <Link
                    href={`/book?dest=${d.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ember hover:bg-ember-dark text-white text-xs font-semibold transition"
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Calculate & Book</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-forest text-sand p-8 sm:p-12 border-2 border-gold/40 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-1.5 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Instant Road Route & Cost Estimate</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl tracking-wide mb-2">
              READY TO GO BEYOND EVERY HORIZON?
            </h2>
            <p className="text-sand/80 text-sm max-w-xl">
              Pick your park, number of days, hotel tier, and transport—see your live OpenStreetMap
              road route and exact trip cost in USD or KES in seconds.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-ember hover:bg-ember-dark text-white font-semibold shadow-lg transition"
            >
              <span>Open Trip Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/account"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-gold/50 text-gold hover:bg-forest-light text-sm font-semibold transition"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>MFA Portal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

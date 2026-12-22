"use client";

import { useState } from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/destinations";
import { MapPin, Clock, ArrowRight, Search } from "lucide-react";

const REGIONS = [
  "All",
  "Kenya",
  "Tanzania",
  "Uganda",
  "Southern Africa",
  "North Africa",
  "Indian Ocean",
  "International",
] as const;

export default function DestinationsPage() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = DESTINATIONS.filter((d) => {
    const matchRegion = region === "All" || d.region === region;
    const matchQ =
      !query.trim() ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase()) ||
      d.category.toLowerCase().includes(query.toLowerCase());
    return matchRegion && matchQ;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
          East Africa · North Africa · Indian Ocean · International
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-2">
          DESTINATIONS
        </h1>
        <p className="text-sm text-bush-soft max-w-2xl">
          Browse wildlife reserves, mountains, coastal beaches, and international escapes. Click any
          destination to configure matching transport (4×4 Land Cruiser, SGR train, commercial flight,
          or private charter), transfers, hotels, and live route map.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                region === r
                  ? "bg-forest text-gold shadow"
                  : "bg-white text-forest border border-sand-dark hover:bg-sand-light"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-bush-soft absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search park, country or style..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full bg-white border border-sand-dark pl-10 pr-4 py-2 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-ember"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((d) => (
          <div
            key={d.slug}
            className="bg-white rounded-2xl border border-sand-dark overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
          >
            <div className="bg-forest px-5 py-4 text-sand flex justify-between items-start gap-2">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold text-bush text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  {d.category}
                </span>
                <h2 className="font-display text-2xl tracking-wide leading-tight">{d.name}</h2>
                <div className="text-xs text-sand/75 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-gold" /> {d.country}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] uppercase tracking-wider text-gold font-semibold">From</div>
                <div className="font-display text-xl text-sand">
                  ${Math.min(...d.hotels.map((h) => h.nightlyUsd))}
                </div>
                <div className="text-[10px] text-sand/65">/night room</div>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <p className="text-sm font-medium text-ember mb-1.5">{d.tagline}</p>
              <p className="text-xs text-bush-soft leading-relaxed mb-4 flex-1">{d.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {d.transportOptions.slice(0, 3).map((t) => (
                  <span
                    key={t.id}
                    className="px-2 py-0.5 rounded-full bg-sand-light border border-sand-dark text-[10px] font-semibold text-forest"
                  >
                    {t.shortLabel}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-forest font-semibold bg-sand-light rounded-xl px-3 py-2 mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-clay" /> {d.driveDurationLabel}
                </span>
                <span>{d.distanceFromNairobiKm} km</span>
              </div>

              <Link
                href={`/book?dest=${d.slug}`}
                className="w-full py-2.5 rounded-full bg-ember hover:bg-ember-dark text-white text-sm font-semibold transition flex items-center justify-center gap-1.5"
              >
                <span>Price & Book This Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

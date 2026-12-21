"use client";

import { useState } from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/destinations";
import { MapPin, Clock, ArrowRight, Search } from "lucide-react";

const REGIONS = ["All", "Kenya", "Tanzania", "Uganda", "Southern Africa"] as const;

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
          Kenya · East Africa · Southern Africa
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-2">
          DESTINATIONS
        </h1>
        <p className="text-sm text-bush-soft max-w-2xl">
          Browse iconic wildlife reserves, snow-capped mountains, coral coastlines, and cross-border
          wonders. Click any park to view road duration, live map route, and hotel pricing.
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
              </div>
              <span className="text-xs text-gold font-semibold shrink-0">{d.country}</span>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-sm font-semibold text-clay mb-2">{d.tagline}</p>
              <p className="text-xs text-bush-soft mb-4 leading-relaxed flex-1">{d.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {d.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-sand-light text-forest border border-sand-dark"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-sand-light rounded-xl p-3 mb-4">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-ember" /> {d.distanceFromNairobiKm} km
                </span>
                <span className="flex items-center gap-1.5 truncate">
                  <Clock className="w-3.5 h-3.5 text-ember shrink-0" /> {d.driveDurationLabel}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-xs text-bush-soft">
                  Best: <strong className="text-forest">{d.bestTime}</strong>
                </div>
                <Link
                  href={`/book?dest=${d.slug}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-ember hover:bg-ember-dark text-white text-xs font-semibold transition"
                >
                  <span>Book</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import {
  DESTINATIONS,
  ADDONS,
  SEASON_MULTIPLIERS,
  USD_TO_KES,
  type Destination,
  type TransportOption,
} from "@/data/destinations";
import { submitBooking, type BookingResponse } from "@/lib/api";
import {
  CalendarCheck,
  Hotel,
  MapPin,
  Clock,
  Users,
  Car,
  TrainFront,
  Plane,
  CheckCircle2,
  Star,
  Sparkles,
  ArrowLeftRight,
} from "lucide-react";

const RouteMap = dynamic(() => import("@/components/RouteMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] rounded-2xl bg-forest/10 animate-pulse flex items-center justify-center text-sm text-forest font-medium">
      Loading interactive route map...
    </div>
  ),
});

const REGION_ORDER: Destination["region"][] = [
  "Kenya",
  "Tanzania",
  "Uganda",
  "Southern Africa",
  "North Africa",
  "Indian Ocean",
  "International",
];

function TransportIcon({ kind, className }: { kind: TransportOption["kind"]; className?: string }) {
  if (kind === "train") return <TrainFront className={className} />;
  if (kind === "flight" || kind === "charter") return <Plane className={className} />;
  return <Car className={className} />;
}

function transportKindBadge(kind: TransportOption["kind"]) {
  switch (kind) {
    case "train":
      return "SGR Train";
    case "flight":
      return "Flight";
    case "charter":
      return "Private Charter";
    default:
      return "Overland Road";
  }
}

function BookingCalculatorInner() {
  const params = useSearchParams();
  const initialSlug = params.get("dest") || "amboseli";
  const initialDest = DESTINATIONS.find((d) => d.slug === initialSlug) || DESTINATIONS[1];

  const [destSlug, setDestSlug] = useState(initialDest.slug);
  const destination = useMemo(
    () => DESTINATIONS.find((d) => d.slug === destSlug) || DESTINATIONS[0],
    [destSlug]
  );

  const [transportId, setTransportId] = useState(initialDest.defaultTransportId);
  const selectedTransport = useMemo(
    () =>
      destination.transportOptions.find((t) => t.id === transportId) ||
      destination.transportOptions.find((t) => t.id === destination.defaultTransportId) ||
      destination.transportOptions[0],
    [destination, transportId]
  );

  const [hotelId, setHotelId] = useState(initialDest.hotels[1]?.id || initialDest.hotels[0].id);
  const selectedHotel = useMemo(
    () => destination.hotels.find((h) => h.id === hotelId) || destination.hotels[0],
    [destination, hotelId]
  );

  const [days, setDays] = useState(initialDest.recommendedDays);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [season, setSeason] = useState<keyof typeof SEASON_MULTIPLIERS>("shoulder");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [currency, setCurrency] = useState<"USD" | "KES">("USD");

  // Traveler details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupPoint, setPickupPoint] = useState("");
  const [travelDate, setTravelDate] = useState("2027-01-15");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(null);

  // Filter add-ons dynamically based on destination category, slug & whether transfers are already included
  const availableAddons = useMemo(() => {
    return ADDONS.filter((a) => {
      if (a.hideWhenTransfersIncluded && selectedTransport.includesTransfers) return false;
      if (a.slugs && !a.slugs.includes(destination.slug)) return false;
      if (a.categories && !a.categories.includes(destination.category)) return false;
      return true;
    });
  }, [destination, selectedTransport]);

  const handleDestinationChange = (slug: string) => {
    setDestSlug(slug);
    const next = DESTINATIONS.find((d) => d.slug === slug);
    if (next) {
      setTransportId(next.defaultTransportId);
      setHotelId(next.hotels[1]?.id || next.hotels[0].id);
      setDays(Math.max(next.minDays, next.recommendedDays));
      setSelectedAddons([]);
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Dynamic live cost calculation adapting to road/train/flight/charter pricing basis
  const calc = useMemo(() => {
    const nights = Math.max(0, days - 1);
    const totalPeople = adults + children;
    const roomsNeeded = Math.max(1, Math.ceil(adults / 2));
    const seasonFactor = SEASON_MULTIPLIERS[season].factor;

    const parkFeesUsd = Math.round(
      destination.parkFeePerAdultUsd * days * (adults + children * 0.5)
    );
    const accommodationUsd = Math.round(
      selectedHotel.nightlyUsd * nights * roomsNeeded * seasonFactor
    );

    let transportUsd = 0;
    let transportBreakdownLabel = "";
    if (selectedTransport.pricingBasis === "per_day") {
      transportUsd = Math.round(selectedTransport.priceUsd * days);
      transportBreakdownLabel = `${days}d × ${selectedTransport.shortLabel}`;
    } else if (selectedTransport.pricingBasis === "per_person_round_trip") {
      const effectiveTravelers = adults + children * 0.75;
      transportUsd = Math.round(selectedTransport.priceUsd * effectiveTravelers);
      transportBreakdownLabel = `${selectedTransport.shortLabel} (return, ${totalPeople} pax)`;
    } else {
      transportUsd = Math.round(selectedTransport.priceUsd);
      transportBreakdownLabel = `${selectedTransport.shortLabel} (private group)`;
    }

    const activeAddons = selectedAddons.filter((id) => availableAddons.some((a) => a.id === id));
    const addonsUsd = activeAddons.reduce((sum, id) => {
      const a = availableAddons.find((x) => x.id === id);
      if (!a) return sum;
      if (a.per === "person") return sum + a.priceUsd * totalPeople;
      if (a.per === "day") return sum + a.priceUsd * days;
      return sum + a.priceUsd;
    }, 0);

    const totalUsd = parkFeesUsd + accommodationUsd + transportUsd + addonsUsd;
    const perAdultUsd = Math.round(totalUsd / Math.max(1, totalPeople));

    return {
      nights,
      roomsNeeded,
      parkFeesUsd,
      accommodationUsd,
      transportUsd,
      transportBreakdownLabel,
      addonsUsd,
      activeAddons,
      totalUsd,
      perAdultUsd,
    };
  }, [destination, selectedHotel, selectedTransport, days, adults, children, season, selectedAddons, availableAddons]);

  const fmt = (usd: number) =>
    currency === "USD"
      ? `$${usd.toLocaleString()}`
      : `KES ${(usd * USD_TO_KES).toLocaleString()}`;

  const fmtTransportPrice = (t: TransportOption) => {
    if (t.pricingBasis === "per_day") return `${fmt(t.priceUsd)} / day`;
    if (t.pricingBasis === "per_person_round_trip") return `${fmt(t.priceUsd)} / person RT`;
    return `${fmt(t.priceUsd)} group RT`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const composedNotes = [
      selectedTransport.includesTransfers && pickupPoint.trim()
        ? `Nairobi pickup/drop-off: ${pickupPoint.trim()}`
        : "",
      `Transport: ${selectedTransport.label}`,
      notes.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    const res = await submitBooking({
      full_name: fullName,
      email,
      phone,
      destination_slug: destination.slug,
      hotel_id: selectedHotel.id,
      days,
      adults,
      children,
      season,
      vehicle_mode: selectedTransport.id,
      travel_date: travelDate,
      addons: calc.activeAddons,
      total_usd: calc.totalUsd,
      notes: composedNotes,
    });
    setConfirmation(res);
    setSubmitting(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
            Dynamic Trip Planner & Estimator
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide">
            BOOK A TRIP
          </h1>
          <p className="text-sm text-bush-soft mt-1 max-w-2xl">
            Transport options, included transfers, fees, and add-ons automatically adapt to where
            you’re going—4×4 Land Cruisers for safaris, SGR train or flights for the coast, and
            full flight + both-end airport transfer packages for international escapes.
          </p>
        </div>

        <div className="inline-flex rounded-full bg-forest p-1 text-xs font-bold shadow">
          <button
            onClick={() => setCurrency("USD")}
            className={`px-4 py-1.5 rounded-full transition ${
              currency === "USD" ? "bg-gold text-bush" : "text-sand"
            }`}
          >
            USD ($)
          </button>
          <button
            onClick={() => setCurrency("KES")}
            className={`px-4 py-1.5 rounded-full transition ${
              currency === "KES" ? "bg-gold text-bush" : "text-sand"
            }`}
          >
            KES (KSh)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: CONFIGURATOR + MAP */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Destination, Travelers & Season */}
          <div className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm space-y-5">
            <h2 className="font-display text-2xl text-forest tracking-wide flex items-center gap-2">
              <MapPin className="w-5 h-5 text-ember" />
              <span>1. Choose Destination & Duration</span>
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-bush-soft mb-1.5">
                Destination / Park / City
              </label>
              <select
                value={destSlug}
                onChange={(e) => handleDestinationChange(e.target.value)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-3 text-sm font-semibold text-forest focus:outline-none focus:ring-2 focus:ring-ember"
              >
                {REGION_ORDER.map((region) => {
                  const group = DESTINATIONS.filter((d) => d.region === region);
                  if (!group.length) return null;
                  return (
                    <optgroup key={region} label={region}>
                      {group.map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name} ({d.country}) — {d.category}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-forest text-gold text-[10px] font-bold uppercase tracking-wider">
                  {destination.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sand text-forest text-[10px] font-bold uppercase tracking-wider">
                  {destination.country}
                </span>
                <span className="text-xs text-bush-soft">Best time: {destination.bestTime}</span>
              </div>
              <p className="text-xs text-bush-soft mt-2">{destination.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-bush-soft mb-1.5">
                  Days ({days}d / {calc.nights}n)
                </label>
                <input
                  type="range"
                  min={destination.minDays}
                  max={14}
                  value={Math.max(destination.minDays, days)}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-ember"
                />
                <div className="text-xs font-semibold text-forest mt-1">
                  Recommended: {destination.recommendedDays} days
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-bush-soft mb-1.5">
                  Adults
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-9 h-9 rounded-lg border border-sand-dark font-bold text-forest hover:bg-sand"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center font-bold text-forest">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(adults + 1)}
                    className="w-9 h-9 rounded-lg border border-sand-dark font-bold text-forest hover:bg-sand"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-bush-soft mb-1.5">
                  Children
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-9 h-9 rounded-lg border border-sand-dark font-bold text-forest hover:bg-sand"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center font-bold text-forest">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(children + 1)}
                    className="w-9 h-9 rounded-lg border border-sand-dark font-bold text-forest hover:bg-sand"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-bush-soft mb-1.5">
                Travel Season
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as keyof typeof SEASON_MULTIPLIERS)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-3.5 py-2.5 text-sm font-medium text-forest"
              >
                {Object.entries(SEASON_MULTIPLIERS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Dynamic Transport Mode Selection */}
          <div className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl text-forest tracking-wide flex items-center gap-2">
                <TransportIcon kind={selectedTransport.kind} className="w-5 h-5 text-ember" />
                <span>2. How You’ll Get There</span>
              </h2>
              <span className="text-[11px] font-semibold text-clay bg-sand-light border border-sand-dark px-2.5 py-1 rounded-full">
                {destination.transportOptions.length} tailored option
                {destination.transportOptions.length > 1 ? "s" : ""} for {destination.country}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {destination.transportOptions.map((opt) => {
                const active = opt.id === selectedTransport.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTransportId(opt.id)}
                    className={`text-left rounded-xl p-4 border-2 transition flex flex-wrap items-center justify-between gap-3 ${
                      active
                        ? "border-ember bg-sand-light shadow-md"
                        : "border-sand-dark bg-white hover:border-forest/40"
                    }`}
                  >
                    <div className="flex-1 min-w-[220px]">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-forest text-gold">
                          <TransportIcon kind={opt.kind} className="w-3 h-3" />
                          {transportKindBadge(opt.kind)}
                        </span>
                        {opt.cabinClass && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sand text-forest">
                            {opt.cabinClass}
                          </span>
                        )}
                        {opt.includesTransfers && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            <ArrowLeftRight className="w-3 h-3" />
                            Transfers Included
                          </span>
                        )}
                      </div>
                      <div className="font-bold text-forest text-sm sm:text-base">{opt.label}</div>
                      <div className="text-xs text-bush-soft mt-0.5">{opt.description}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-xl text-forest">{fmtTransportPrice(opt)}</div>
                      <div className="text-[11px] text-clay font-medium">{opt.durationLabel}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedTransport.includesTransfers && (
              <div className="rounded-xl bg-forest/5 border border-forest/20 p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-ember" />
                  Both-End Pickup & Drop-off Included
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-bush-soft">
                  <div className="bg-white rounded-lg px-3 py-2 border border-sand-dark">
                    <span className="font-bold text-forest block">Kenya Side</span>
                    {selectedTransport.originTransferLabel}
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 border border-sand-dark">
                    <span className="font-bold text-forest block">Destination Side</span>
                    {selectedTransport.destinationTransferLabel}
                  </div>
                </div>
                <div className="pt-1">
                  <label className="block text-[11px] font-semibold text-forest mb-1">
                    Nairobi Pickup / Drop-off Area (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Westlands, Kilimani, Karen, CBD, or hotel name"
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    className="w-full rounded-lg border border-sand-dark bg-white px-3 py-2 text-xs text-forest focus:outline-none focus:ring-2 focus:ring-ember"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Hotel Selection */}
          <div className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm space-y-4">
            <h2 className="font-display text-2xl text-forest tracking-wide flex items-center gap-2">
              <Hotel className="w-5 h-5 text-ember" />
              <span>3. Select Hotel / Resort / Lodge Tier</span>
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {destination.hotels.map((h) => {
                const active = h.id === selectedHotel.id;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setHotelId(h.id)}
                    className={`text-left rounded-xl p-4 border-2 transition flex flex-wrap items-center justify-between gap-3 ${
                      active
                        ? "border-ember bg-sand-light shadow-md"
                        : "border-sand-dark bg-white hover:border-forest/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-forest text-gold">
                          {h.tier}
                        </span>
                        <span className="inline-flex items-center text-gold">
                          {Array.from({ length: h.stars }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-gold" />
                          ))}
                        </span>
                        <span className="text-[11px] font-medium text-bush-soft">
                          {h.mealPlan}
                        </span>
                      </div>
                      <div className="font-bold text-forest text-base">{h.name}</div>
                      <div className="text-xs text-bush-soft">{h.highlight}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-2xl text-forest">{fmt(h.nightlyUsd)}</div>
                      <div className="text-[11px] text-bush-soft">per room / night</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Optional Add-Ons (tailored to category & transport) */}
          {availableAddons.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm space-y-3">
              <h2 className="font-display text-2xl text-forest tracking-wide flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ember" />
                <span>4. Optional Experiences</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableAddons.map((a) => {
                  const checked = selectedAddons.includes(a.id);
                  return (
                    <label
                      key={a.id}
                      className={`cursor-pointer rounded-xl p-3.5 border transition flex items-start gap-3 ${
                        checked ? "border-forest bg-sand-light" : "border-sand-dark"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(a.id)}
                        className="mt-1 accent-ember"
                      />
                      <div className="text-xs">
                        <div className="font-bold text-forest">{a.name}</div>
                        <div className="text-clay font-semibold">
                          {fmt(a.priceUsd)} / {a.per}
                        </div>
                        <div className="text-bush-soft mt-0.5">{a.note}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. Transport-Aware OpenStreetMap Route */}
          <RouteMap destination={destination} transport={selectedTransport} />
        </div>

        {/* RIGHT COLUMN: STICKY LIVE PRICE CALCULATOR & BOOKING FORM */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-5">
          <div className="bg-forest text-sand rounded-2xl p-6 border-2 border-gold/40 shadow-xl">
            <div className="flex items-center justify-between border-b border-gold/25 pb-3 mb-4">
              <div>
                <div className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                  Live Trip Estimate · {destination.country}
                </div>
                <div className="font-display text-2xl tracking-wide">{destination.name}</div>
              </div>
              <CalendarCheck className="w-6 h-6 text-gold shrink-0" />
            </div>

            <div className="space-y-2.5 text-sm border-b border-gold/20 pb-4 mb-4">
              <div className="flex justify-between gap-2">
                <span className="text-sand/80">
                  Hotel ({calc.nights} night{calc.nights !== 1 ? "s" : ""} × {calc.roomsNeeded} room
                  {calc.roomsNeeded > 1 ? "s" : ""})
                </span>
                <span className="font-semibold shrink-0">{fmt(calc.accommodationUsd)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-sand/80">
                  {destination.feeLabel} ({days}d)
                </span>
                <span className="font-semibold shrink-0">{fmt(calc.parkFeesUsd)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-sand/80 flex items-center gap-1">
                  <TransportIcon kind={selectedTransport.kind} className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{calc.transportBreakdownLabel}</span>
                </span>
                <span className="font-semibold shrink-0">{fmt(calc.transportUsd)}</span>
              </div>
              {selectedTransport.includesTransfers && (
                <div className="text-[11px] text-emerald-300 flex items-center gap-1 pl-4">
                  <ArrowLeftRight className="w-3 h-3" /> Both-end pickup & drop-off included
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="text-sand/80">Optional add-ons</span>
                <span className="font-semibold shrink-0">{fmt(calc.addonsUsd)}</span>
              </div>
              <div className="flex justify-between text-xs text-gold pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {selectedTransport.durationLabel}
                </span>
                <span>{destination.distanceFromNairobiKm} km</span>
              </div>
            </div>

            <div className="flex items-end justify-between mb-1">
              <span className="text-xs uppercase tracking-widest text-sand/75 font-semibold">
                Estimated Total
              </span>
              <span className="font-display text-4xl text-gold">{fmt(calc.totalUsd)}</span>
            </div>
            <div className="text-right text-xs text-sand/75 flex items-center justify-end gap-1 mb-5">
              <Users className="w-3.5 h-3.5" /> Approx. {fmt(calc.perAdultUsd)} per traveler
            </div>

            {confirmation ? (
              <div className="bg-forest-light border border-gold/40 rounded-xl p-4 text-sm space-y-2">
                <div className="flex items-center gap-2 text-gold font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Reservation Request Received!</span>
                </div>
                <div className="text-sand">
                  Reference: <strong className="text-gold">{confirmation.reference}</strong>
                </div>
                <p className="text-xs text-sand/85">{confirmation.message}</p>
                <button
                  onClick={() => setConfirmation(null)}
                  className="mt-2 px-4 py-1.5 rounded-full bg-ember text-white text-xs font-semibold"
                >
                  Book another trip
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl bg-forest-dark border border-gold/25 px-3.5 py-2.5 text-sm text-sand placeholder:text-sand/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-forest-dark border border-gold/25 px-3.5 py-2.5 text-sm text-sand placeholder:text-sand/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl bg-forest-dark border border-gold/25 px-3.5 py-2.5 text-sm text-sand placeholder:text-sand/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gold font-semibold mb-1">
                    Preferred Departure Date
                  </label>
                  <input
                    required
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl bg-forest-dark border border-gold/25 px-3.5 py-2 text-sm text-sand focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Dietary requests, visa/passport questions, or special notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl bg-forest-dark border border-gold/25 px-3.5 py-2 text-sm text-sand placeholder:text-sand/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-ember hover:bg-ember-dark disabled:opacity-60 text-white font-semibold shadow-lg transition"
                >
                  {submitting ? "Submitting Request..." : "Request This Trip"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-forest font-semibold">Loading calculator...</div>}>
      <BookingCalculatorInner />
    </Suspense>
  );
}

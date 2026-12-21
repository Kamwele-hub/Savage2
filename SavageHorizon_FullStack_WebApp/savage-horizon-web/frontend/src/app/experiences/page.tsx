import Link from "next/link";
import { Trees, Mountain, Waves, Users, ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    icon: Trees,
    title: "Classic Wildlife Safaris",
    places: "Maasai Mara · Amboseli · Tsavo · Serengeti · Samburu · Lake Nakuru",
    desc: "Early-morning and golden-hour game drives in custom 4×4 pop-up roof Land Cruisers with experienced, English & Swahili speaking driver-guides.",
    slug: "maasai-mara",
  },
  {
    icon: Mountain,
    title: "Mountain Treks & Day Hikes",
    places: "Mount Kilimanjaro · Mount Kenya · Longonot · Aberdares",
    desc: "From invigorating weekend ridge hikes near Nairobi to supported multi-day alpine expeditions up Point Lenana and Uhuru Peak.",
    slug: "mount-kenya",
  },
  {
    icon: Waves,
    title: "Beach & Coastal Escapes",
    places: "Diani Beach · Watamu · Kisite Marine Park · Zanzibar",
    desc: "Pair dusty savanna drives with Swahili dhow cruises, coral reef snorkeling, seafood feasts, and laid-back Indian Ocean resorts.",
    slug: "diani-beach",
  },
  {
    icon: Users,
    title: "Culture, Cities & Cross-Border",
    places: "Nairobi National Park · Maasai Villages · Bwindi · Victoria Falls",
    desc: "Community-led storytelling, heritage walks, gorilla trekking permits, and seamless cross-border itineraries across East & Southern Africa.",
    slug: "victoria-falls",
  },
];

export default function ExperiencesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
          The Full Tourism Spectrum
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-2">
          EXPERIENCES
        </h1>
        <p className="text-sm text-bush-soft max-w-2xl">
          Every journey is tailored around your pace, comfort tier, and curiosity—whether it’s your
          very first Nairobi game drive or a bucket-list Kilimanjaro summit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className="bg-white rounded-2xl p-7 border border-sand-dark shadow-sm hover:shadow-lg transition flex flex-col"
            >
              <div className="w-12 h-12 rounded-2xl bg-forest text-gold flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-display text-3xl text-forest tracking-wide mb-1.5">{c.title}</h2>
              <p className="text-xs font-bold text-ember uppercase tracking-wider mb-3">
                {c.places}
              </p>
              <p className="text-sm text-bush-soft leading-relaxed flex-1 mb-5">{c.desc}</p>
              <Link
                href={`/book?dest=${c.slug}`}
                className="inline-flex items-center gap-2 text-forest font-bold text-sm hover:text-ember transition"
              >
                <span>Price a sample trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

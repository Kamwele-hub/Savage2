const FAQS = [
  {
    q: "How are trip prices calculated?",
    a: "Our interactive Book a Trip calculator multiplies real park conservation fees, hotel nightly rates (adjusted for season and rooms), vehicle/driver-guide costs, and any optional experiences you select. You can view totals in USD or KES instantly.",
  },
  {
    q: "Are all trips strictly by road?",
    a: "Most Kenyan and northern Tanzania safaris travel comfortably by road in our 4×4 pop-up roof Safari Land Cruisers or tour vans. You can also choose the Bush Flight + Local 4×4 option for longer routes like Serengeti, Bwindi, or Victoria Falls.",
  },
  {
    q: "Do I need a visa or yellow fever certificate?",
    a: "International visitors entering Kenya typically apply for the Kenya Electronic Travel Authorisation (eTA) online before departure. Cross-border trips into Tanzania (Kilimanjaro, Serengeti) or Uganda (Bwindi) require a valid passport and often a Yellow Fever vaccination certificate.",
  },
  {
    q: "Is Savage Horizon suitable for families, seniors, and local residents?",
    a: "Yes. We customize daily pacing, lodge accessibility, child-friendly rooms, and resident or non-resident park fee quotes so everyone feels comfortable and welcome.",
  },
  {
    q: "How do payments and MFA security work?",
    a: "Bookings submitted through our Traveler Portal are protected with JWT authentication and optional TOTP Multi-Factor Authentication (MFA). Deposits can be finalized via M-Pesa, bank transfer, or card once our team confirms lodge availability.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
          Helpful Information
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-2">
          TRAVEL FAQ
        </h1>
        <p className="text-sm text-bush-soft">
          Quick answers on road travel, park fees, visas, packing, and booking security.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((f) => (
          <div key={f.q} className="bg-white rounded-2xl p-6 border border-sand-dark shadow-sm">
            <h2 className="font-bold text-forest text-base mb-2">{f.q}</h2>
            <p className="text-sm text-bush-soft leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

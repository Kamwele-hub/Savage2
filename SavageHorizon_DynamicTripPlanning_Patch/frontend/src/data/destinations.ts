export interface HotelOption {
  id: string;
  name: string;
  tier: "Budget Camp" | "Mid-Range Lodge" | "Luxury Tented Camp" | "Budget Resort" | "Mid-Range Resort" | "Luxury Resort" | "Budget Hotel" | "Mid-Range Hotel" | "Luxury Hotel";
  stars: number;
  nightlyUsd: number;
  mealPlan: "Full Board" | "Half Board" | "All Inclusive" | "Bed & Breakfast";
  highlight: string;
}

export type TransportKind = "road" | "train" | "flight" | "charter";
export type TransportPricingBasis = "per_day" | "per_person_round_trip" | "per_booking_round_trip";

export interface TransportOption {
  id: string;
  label: string;
  shortLabel: string;
  kind: TransportKind;
  pricingBasis: TransportPricingBasis;
  priceUsd: number;
  durationLabel: string;
  description: string;
  includesTransfers: boolean;
  originTransferLabel?: string;
  destinationTransferLabel?: string;
  cabinClass?: string;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: "Kenya" | "Tanzania" | "Uganda" | "Southern Africa" | "North Africa" | "Indian Ocean" | "International";
  category: "Safari" | "Mountain Hike" | "Coastal" | "Cultural" | "City & Heritage" | "Day Trip";
  tagline: string;
  description: string;
  bestTime: string;
  minDays: number;
  recommendedDays: number;
  parkFeePerAdultUsd: number;
  feeLabel: string;
  vehiclePerDayUsd: number;
  distanceFromNairobiKm: number;
  driveDurationLabel: string;
  routeNotes: string;
  lat: number;
  lng: number;
  highlights: string[];
  defaultTransportId: string;
  transportOptions: TransportOption[];
  hotels: HotelOption[];
}

export const NAIROBI_HUB = {
  name: "Nairobi HQ (Starting Hub)",
  lat: -1.2921,
  lng: 36.8219,
};

export const USD_TO_KES = 129;

export interface AddonItem {
  id: string;
  name: string;
  priceUsd: number;
  per: "person" | "day" | "booking";
  note: string;
  categories?: Destination["category"][];
  slugs?: string[];
  hideWhenTransfersIncluded?: boolean;
}

export const ADDONS: AddonItem[] = [
  {
    id: "balloon",
    name: "Sunrise Hot Air Balloon Safari",
    priceUsd: 450,
    per: "person",
    note: "Includes champagne bush breakfast (available on Mara & Serengeti trips).",
    slugs: ["maasai-mara", "serengeti"],
  },
  {
    id: "cultural",
    name: "Local Village / Heritage Cultural Visit",
    priceUsd: 35,
    per: "person",
    note: "Community-led storytelling, traditional crafts, and guided local walk.",
    categories: ["Safari", "Mountain Hike", "Cultural", "Day Trip"],
  },
  {
    id: "photo_guide",
    name: "Pro Wildlife / Travel Photography Guide",
    priceUsd: 95,
    per: "day",
    note: "Golden-hour positioning, composition coaching, and camera support.",
    categories: ["Safari", "Mountain Hike", "Day Trip"],
  },
  {
    id: "coastal_excursion",
    name: "Dhow Sailing & Marine Snorkeling Trip",
    priceUsd: 75,
    per: "person",
    note: "Full-day traditional dhow cruise, reef snorkeling gear & fresh seafood lunch.",
    categories: ["Coastal"],
  },
  {
    id: "city_guided_tour",
    name: "Full-Day Guided Heritage & Landmarks Tour",
    priceUsd: 85,
    per: "person",
    note: "Licensed local guide covering flagship monuments, museums & markets.",
    categories: ["City & Heritage", "Cultural"],
  },
  {
    id: "travel_insurance",
    name: "Comprehensive Travel & Medical Cover",
    priceUsd: 45,
    per: "person",
    note: "Recommended for flights, cross-border trips, and international packages.",
    categories: ["Coastal", "Cultural", "City & Heritage"],
  },
  {
    id: "airport_transfer",
    name: "JKIA Private Airport Pickup & Drop-off",
    priceUsd: 55,
    per: "booking",
    note: "Meet-and-greet in Nairobi with chilled bottled water (for road/custom arrivals).",
    hideWhenTransfersIncluded: true,
  },
];

// Reusable transport builders so every destination offers realistic, context-aware modes
const safariTransportOptions = (vehiclePerDay: number, bushFlightUsd?: number): TransportOption[] => {
  const opts: TransportOption[] = [
    {
      id: "land_cruiser",
      label: "4×4 Pop-Up Roof Safari Land Cruiser",
      shortLabel: "4×4 Land Cruiser",
      kind: "road",
      pricingBasis: "per_day",
      priceUsd: vehiclePerDay,
      durationLabel: "Overland road safari",
      description: "Flagship private 4×4 with pop-up roof, window seats, cooler box & driver-guide.",
      includesTransfers: false,
    },
    {
      id: "tour_van",
      label: "Pop-Up Roof Safari Tour Van",
      shortLabel: "Safari Tour Van",
      kind: "road",
      pricingBasis: "per_day",
      priceUsd: Math.max(85, vehiclePerDay - 45),
      durationLabel: "Overland road safari",
      description: "Budget-friendly pop-up roof van suited for tarmac & well-graded park tracks.",
      includesTransfers: false,
    },
  ];
  if (bushFlightUsd) {
    opts.push({
      id: "bush_flight",
      label: "Domestic Bush Flight (Wilson) + Local 4×4 Game Drives",
      shortLabel: "Bush Flight + 4×4",
      kind: "flight",
      pricingBasis: "per_person_round_trip",
      priceUsd: bushFlightUsd,
      durationLabel: "1 hr flight + airstrip transfer",
      description: "Skip long highway drives with return light aircraft from Wilson Airport plus shared lodge 4×4 game drives.",
      includesTransfers: true,
      originTransferLabel: "Nairobi Pickup & Drop-off ↔ Wilson Airport",
      destinationTransferLabel: "Park Airstrip Pickup & Drop-off ↔ Camp/Lodge",
      cabinClass: "Light Aircraft Economy",
    });
  }
  return opts;
};

const kenyaCoastTransportOptions = (
  airportName: string,
  stationName: string,
  roadHours: string,
  roadPerDay: number,
  flightUsd: number,
  charterUsd: number
): TransportOption[] => [
  {
    id: "sgr_economy",
    label: "SGR Madaraka Express — Economy Class (+ Transfers)",
    shortLabel: "SGR Economy",
    kind: "train",
    pricingBasis: "per_person_round_trip",
    priceUsd: 45,
    durationLabel: "4 hrs 30 min SGR + road transfer",
    description: "Comfortable return SGR rail tickets plus scheduled pickups/drop-offs at both Nairobi and coastal stations.",
    includesTransfers: true,
    originTransferLabel: "Nairobi Pickup & Drop-off ↔ Syokimau SGR Terminus",
    destinationTransferLabel: `${stationName} ↔ Beach Resort`,
    cabinClass: "Economy Class",
  },
  {
    id: "sgr_first",
    label: "SGR Madaraka Express — First / Business Class (+ Transfers)",
    shortLabel: "SGR First Class",
    kind: "train",
    pricingBasis: "per_person_round_trip",
    priceUsd: 95,
    durationLabel: "4 hrs 30 min SGR + private transfer",
    description: "Spacious VIP rail cabin with wider reclining seats and private car transfers at both ends.",
    includesTransfers: true,
    originTransferLabel: "Private Nairobi Pickup & Drop-off ↔ Syokimau SGR Terminus",
    destinationTransferLabel: `Private ${stationName} ↔ Beach Resort`,
    cabinClass: "First / Business Class",
  },
  {
    id: "domestic_flight",
    label: `Return Flight (Nairobi → ${airportName}) + Airport Transfers`,
    shortLabel: "Domestic Flight",
    kind: "flight",
    pricingBasis: "per_person_round_trip",
    priceUsd: flightUsd,
    durationLabel: "1 hr 15 min flight + resort transfer",
    description: "Direct return commercial flight with pickup/drop-off in Nairobi and at the coastal airport.",
    includesTransfers: true,
    originTransferLabel: "Nairobi Pickup & Drop-off ↔ JKIA / Wilson Airport",
    destinationTransferLabel: `${airportName} Pickup & Drop-off ↔ Resort`,
    cabinClass: "Economy Class",
  },
  {
    id: "private_charter",
    label: `Private Air Charter (Wilson → ${airportName}) + VIP Transfers`,
    shortLabel: "Private Charter",
    kind: "charter",
    pricingBasis: "per_booking_round_trip",
    priceUsd: charterUsd,
    durationLabel: "55 min private flight",
    description: "Exclusive charter aircraft for your group (up to 6 travelers) on your preferred schedule with VIP tarmac transfers.",
    includesTransfers: true,
    originTransferLabel: "Private Chauffeur Nairobi ↔ Wilson VIP Terminal",
    destinationTransferLabel: `VIP ${airportName} Meet & Greet ↔ Resort`,
    cabinClass: "Private Charter",
  },
  {
    id: "road_transfer",
    label: "Private Coastal Road Van / Highway Transfer",
    shortLabel: "Private Road Van",
    kind: "road",
    pricingBasis: "per_day",
    priceUsd: roadPerDay,
    durationLabel: roadHours,
    description: "Door-to-door scenic drive along the Mombasa Highway—best if pairing with Tsavo East or West.",
    includesTransfers: false,
  },
];

const flightPackageOptions = (
  destAirport: string,
  flightHours: string,
  economyUsd: number,
  businessUsd: number,
  localNote: string,
  charterUsd?: number
): TransportOption[] => {
  const opts: TransportOption[] = [
    {
      id: "intl_flight",
      label: `Return Flight (JKIA → ${destAirport}) + Both-End Transfers`,
      shortLabel: "Return Flight (Eco)",
      kind: "flight",
      pricingBasis: "per_person_round_trip",
      priceUsd: economyUsd,
      durationLabel: flightHours,
      description: `Round-trip economy airfare from Nairobi with Nairobi pickup/drop-off, ${destAirport} airport pickup/drop-off, and ${localNote}.`,
      includesTransfers: true,
      originTransferLabel: "Nairobi Pickup & Drop-off ↔ JKIA (Kenya)",
      destinationTransferLabel: `${destAirport} Pickup & Drop-off ↔ Hotel`,
      cabinClass: "Economy Class",
    },
    {
      id: "intl_flight_business",
      label: `Business Class Flight (JKIA → ${destAirport}) + VIP Transfers`,
      shortLabel: "Flight (Business)",
      kind: "flight",
      pricingBasis: "per_person_round_trip",
      priceUsd: businessUsd,
      durationLabel: flightHours,
      description: `Priority check-in, lounge access, lie-flat/business cabin plus executive private transfers on both the Kenya and destination sides.`,
      includesTransfers: true,
      originTransferLabel: "Executive Nairobi Pickup & Drop-off ↔ JKIA VIP",
      destinationTransferLabel: `Executive ${destAirport} Pickup & Drop-off ↔ Hotel`,
      cabinClass: "Business Class",
    },
  ];
  if (charterUsd) {
    opts.push({
      id: "private_charter",
      label: `Private Charter Aircraft (Nairobi → ${destAirport}) + VIP Transfers`,
      shortLabel: "Private Charter",
      kind: "charter",
      pricingBasis: "per_booking_round_trip",
      priceUsd: charterUsd,
      durationLabel: flightHours,
      description: "On-demand private charter for your group with fast-track immigration support and private tarmac transfers.",
      includesTransfers: true,
      originTransferLabel: "Private Chauffeur Nairobi ↔ Wilson / JKIA VIP",
      destinationTransferLabel: `VIP ${destAirport} Meet & Greet ↔ Hotel`,
      cabinClass: "Private Charter",
    });
  }
  return opts;
};

export const DESTINATIONS: Destination[] = [
  // ==================== KENYA SAFARIS & HIKES ====================
  {
    slug: "maasai-mara",
    name: "Maasai Mara National Reserve",
    country: "Kenya",
    region: "Kenya",
    category: "Safari",
    tagline: "Iconic Big Five plains & the Great Migration.",
    description:
      "Golden rolling savannas teeming with lions, elephants, cheetahs, leopards, and over 1.5 million migrating wildebeest between July and October.",
    bestTime: "Jul – Oct (Migration) & Jan – Feb",
    minDays: 2,
    recommendedDays: 3,
    parkFeePerAdultUsd: 100,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 180,
    distanceFromNairobiKm: 275,
    driveDurationLabel: "5 hrs 30 min by road",
    routeNotes: "Via Mai Mahiu, Great Rift Valley viewpoint, and Narok town (tarmac to Narok, scenic murram into the reserve).",
    lat: -1.4061,
    lng: 35.0169,
    highlights: ["Big Five game drives", "Mara River crossings", "Optional balloon safari", "Maasai cultural visit"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(180, 390),
    hotels: [
      { id: "mm-1", name: "Lenchada Tourist Camp", tier: "Budget Camp", stars: 3, nightlyUsd: 95, mealPlan: "Full Board", highlight: "Permanent en-suite tents near Sekenani Gate." },
      { id: "mm-2", name: "Mara Sopa Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 215, mealPlan: "Full Board", highlight: "Hillside views over Oloolaimutia Valley with pool." },
      { id: "mm-3", name: "Sarova Mara Game Camp", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 390, mealPlan: "All Inclusive", highlight: "Prime wildlife corridor, luxury canvas suites & spa." },
    ],
  },
  {
    slug: "amboseli",
    name: "Amboseli National Park",
    country: "Kenya",
    region: "Kenya",
    category: "Safari",
    tagline: "Huge elephant herds beneath Mount Kilimanjaro.",
    description:
      "Famous for close-up encounters with free-ranging elephant families framed against Africa’s highest snow-capped peak—straight from our signature header.",
    bestTime: "Jun – Oct & Jan – Feb",
    minDays: 2,
    recommendedDays: 3,
    parkFeePerAdultUsd: 80,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 165,
    distanceFromNairobiKm: 240,
    driveDurationLabel: "4 hrs 15 min by road",
    routeNotes: "Via Mombasa Highway (A104) to Emali, then scenic tarmac across Kajiado plains into Kimana Gate.",
    lat: -2.6527,
    lng: 37.2606,
    highlights: ["Kilimanjaro sunrise views", "Observation Hill panorama", "Large elephant herds", "400+ bird species"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(165, 310),
    hotels: [
      { id: "am-1", name: "AA Lodge Amboseli", tier: "Budget Camp", stars: 3, nightlyUsd: 110, mealPlan: "Full Board", highlight: "Family-friendly cottages just 2 km from Kimana Gate." },
      { id: "am-2", name: "Kibo Safari Camp", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 210, mealPlan: "Full Board", highlight: "Classic canvas tents facing Kilimanjaro peak." },
      { id: "am-3", name: "Ol Tukai Lodge Amboseli", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 365, mealPlan: "All Inclusive", highlight: "Front-row mountain & swamp elephant viewing." },
    ],
  },
  {
    slug: "tsavo",
    name: "Tsavo East & West National Parks",
    country: "Kenya",
    region: "Kenya",
    category: "Safari",
    tagline: "Red-earth elephants, lava flows & Mzima Springs.",
    description:
      "Kenya’s largest wild frontier—combining the iconic red-dusted elephants of Tsavo East with the volcanic hills, hippo pools, and rhino sanctuary of Tsavo West.",
    bestTime: "Jun – Oct & Jan – Feb",
    minDays: 2,
    recommendedDays: 3,
    parkFeePerAdultUsd: 60,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 165,
    distanceFromNairobiKm: 330,
    driveDurationLabel: "5 hrs 15 min by road",
    routeNotes: "Via A109 Mombasa Highway through Machakos & Voi (easy link onward to Mombasa/Diani).",
    lat: -2.7793,
    lng: 38.7717,
    highlights: ["Red elephants", "Mzima Springs underwater hide", "Shetani Lava Flows", "Mudanda Rock"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(165),
    hotels: [
      { id: "ts-1", name: "Voi Wildlife Lodge", tier: "Budget Camp", stars: 3, nightlyUsd: 105, mealPlan: "Full Board", highlight: "Active waterhole overlooking Tsavo East plains." },
      { id: "ts-2", name: "Ashnil Aruba Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 195, mealPlan: "Full Board", highlight: "Set beside Aruba Dam along the Voi River." },
      { id: "ts-3", name: "Kilaguni Serena Safari Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 325, mealPlan: "Full Board", highlight: "Volcanic stone lodge facing Chyulu Hills." },
    ],
  },
  {
    slug: "nairobi-national-park",
    name: "Nairobi National Park",
    country: "Kenya",
    region: "Kenya",
    category: "Day Trip",
    tagline: "Wild rhinos & lions against the city skyline.",
    description:
      "The world’s only capital-city national park—perfect for half-day or full-day safaris featuring endangered black rhinos, lions, giraffes, and Sheldrick Elephant Orphanage.",
    bestTime: "Year-round",
    minDays: 1,
    recommendedDays: 1,
    parkFeePerAdultUsd: 45,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 110,
    distanceFromNairobiKm: 12,
    driveDurationLabel: "30 min from CBD",
    routeNotes: "Quick morning transfer via Lang'ata Road straight to Main Gate (beats city traffic).",
    lat: -1.3733,
    lng: 36.8581,
    highlights: ["Black rhino sanctuary", "Nairobi skyline backdrop", "Ivory Burning Site", "Giraffe Centre add-on"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(110),
    hotels: [
      { id: "nr-1", name: "Tamarind Tree Hotel", tier: "Budget Hotel", stars: 4, nightlyUsd: 115, mealPlan: "Half Board", highlight: "Stylish modern base minutes from Lang'ata Gate." },
      { id: "nr-2", name: "Ole Sereni Hotel", tier: "Mid-Range Hotel", stars: 4, nightlyUsd: 185, mealPlan: "Half Board", highlight: "Terrace dining overlooking the park boundary." },
      { id: "nr-3", name: "The Emakoko Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 480, mealPlan: "All Inclusive", highlight: "Boutique cliffside sanctuary inside the park rim." },
    ],
  },
  {
    slug: "mount-kenya",
    name: "Mount Kenya National Park",
    country: "Kenya",
    region: "Kenya",
    category: "Mountain Hike",
    tagline: "Glacial peaks, alpine tarns & Point Lenana hikes.",
    description:
      "Africa’s second-highest peak offering unforgettable day hikes through bamboo forests or multi-day treks to Point Lenana (4,985 m) via Sirimon and Chogoria routes.",
    bestTime: "Jan – Feb & Aug – Sep",
    minDays: 2,
    recommendedDays: 4,
    parkFeePerAdultUsd: 65,
    feeLabel: "Park & mountain fees",
    vehiclePerDayUsd: 155,
    distanceFromNairobiKm: 195,
    driveDurationLabel: "3 hrs 45 min by road",
    routeNotes: "Via Thika Superhighway (A2), Sagana, and Nanyuki to Sirimon Gate (tarmac highway all the way).",
    lat: -0.1521,
    lng: 37.3084,
    highlights: ["Point Lenana sunrise", "Lake Michaelson & Gorges Valley", "Giant lobelias", "Equatorial glaciers"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(155),
    hotels: [
      { id: "mk-1", name: "Naro Moru River Lodge", tier: "Budget Camp", stars: 3, nightlyUsd: 88, mealPlan: "Half Board", highlight: "Legendary climbers’ base along a forested river." },
      { id: "mk-2", name: "Mountain Rock Bantu Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 165, mealPlan: "Full Board", highlight: "Cozy highland chalets with fireplace & gardens." },
      { id: "mk-3", name: "Fairmont Mount Kenya Safari Club", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 420, mealPlan: "All Inclusive", highlight: "Iconic luxury estate right on the Equator line." },
    ],
  },
  {
    slug: "lake-nakuru",
    name: "Lake Nakuru National Park",
    country: "Kenya",
    region: "Kenya",
    category: "Safari",
    tagline: "Flamingos, white rhinos & Rift Valley cliffs.",
    description:
      "Compact, action-packed Rift Valley gem featuring lakeside birdlife, both black and white rhinos, tree-climbing lions, and sweeping views from Baboon Cliff.",
    bestTime: "Year-round",
    minDays: 1,
    recommendedDays: 2,
    parkFeePerAdultUsd: 65,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 145,
    distanceFromNairobiKm: 165,
    driveDurationLabel: "3 hrs by road",
    routeNotes: "Easy smooth drive along the Nairobi–Nakuru Highway with a stop at the Rift Valley escarpment.",
    lat: -0.3667,
    lng: 36.0833,
    highlights: ["White & black rhinos", "Flamingos & pelicans", "Baboon Cliff lookout", "Makalia Falls"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(145),
    hotels: [
      { id: "ln-1", name: "Flamingo Hill Tented Camp", tier: "Budget Camp", stars: 3, nightlyUsd: 115, mealPlan: "Full Board", highlight: "Cozy shaded tents inside the park grounds." },
      { id: "ln-2", name: "Lake Nakuru Sopa Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 190, mealPlan: "Full Board", highlight: "Sweeping elevated views across the lake." },
      { id: "ln-3", name: "Sarova Lion Hill Game Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 310, mealPlan: "Full Board", highlight: "Panoramic chalets surrounded by acacia forest." },
    ],
  },
  {
    slug: "samburu",
    name: "Samburu National Reserve",
    country: "Kenya",
    region: "Kenya",
    category: "Safari",
    tagline: "Rare northern species & vibrant Samburu culture.",
    description:
      "Rugged, crowd-free northern Kenya sanctuary along the Ewaso Ng’iro River—home to the ‘Samburu Special Five’: Grevy’s zebra, reticulated giraffe, Somali ostrich, gerenuk, and beisa oryx.",
    bestTime: "Jun – Oct & Dec – Mar",
    minDays: 3,
    recommendedDays: 3,
    parkFeePerAdultUsd: 70,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 175,
    distanceFromNairobiKm: 345,
    driveDurationLabel: "6 hrs by road",
    routeNotes: "Scenic northern route via Nanyuki, Isiolo, and Archer’s Post.",
    lat: 0.5692,
    lng: 37.5343,
    highlights: ["Samburu Special Five", "Ewaso Ng'iro riverbanks", "Samburu village immersion", "Fewer crowds"],
    defaultTransportId: "land_cruiser",
    transportOptions: safariTransportOptions(175, 360),
    hotels: [
      { id: "sb-1", name: "Samburu Simba Lodge", tier: "Budget Camp", stars: 3, nightlyUsd: 120, mealPlan: "Full Board", highlight: "Overlooks Buffalo Springs plains & river." },
      { id: "sb-2", name: "Ashnil Samburu Camp", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 230, mealPlan: "Full Board", highlight: "Riverside luxury tents beneath doum palms." },
      { id: "sb-3", name: "Saruni Samburu", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 540, mealPlan: "All Inclusive", highlight: "Dramatic cliffside villas with 200-mile views." },
    ],
  },

  // ==================== KENYA COASTAL BEACHES ====================
  {
    slug: "diani-beach",
    name: "Diani Beach & Ukunda",
    country: "Kenya",
    region: "Kenya",
    category: "Coastal",
    tagline: "Powder-white Indian Ocean sands & coral reefs.",
    description:
      "Kenya’s flagship South Coast escape—choose SGR Madaraka Express (Economy or First Class), direct flight to Ukunda Airstrip, or a private air charter, with transfers included on both ends.",
    bestTime: "Dec – Mar & Jul – Oct",
    minDays: 2,
    recommendedDays: 4,
    parkFeePerAdultUsd: 25,
    feeLabel: "Marine park & coastal fees",
    vehiclePerDayUsd: 130,
    distanceFromNairobiKm: 525,
    driveDurationLabel: "4 hrs 30 min SGR / 1 hr 15 min flight",
    routeNotes: "Recommended via SGR to Miritini + Dongo Kundu Bypass or direct flight into Ukunda Airstrip (UKA).",
    lat: -4.2799,
    lng: 39.5947,
    highlights: ["Kisite Marine Park snorkeling", "Sunset dhow sailing", "White-sand beaches", "Shimba Hills day trip"],
    defaultTransportId: "sgr_economy",
    transportOptions: kenyaCoastTransportOptions(
      "Ukunda Airstrip (UKA)",
      "Mombasa SGR Terminus (Miritini)",
      "8 hrs 30 min by road",
      130,
      165,
      2450
    ),
    hotels: [
      { id: "db-1", name: "Diani Sea Resort", tier: "Budget Resort", stars: 4, nightlyUsd: 135, mealPlan: "All Inclusive", highlight: "Beachfront Makuti-roof gardens & pool." },
      { id: "db-2", name: "Leopard Beach Resort & Spa", tier: "Mid-Range Resort", stars: 4, nightlyUsd: 220, mealPlan: "All Inclusive", highlight: "Ocean-cliff resort with spa & diving center." },
      { id: "db-3", name: "Swahili Beach Resort", tier: "Luxury Resort", stars: 5, nightlyUsd: 380, mealPlan: "Half Board", highlight: "Cascading infinity pools & Swahili architecture." },
    ],
  },
  {
    slug: "mombasa-nyali",
    name: "Mombasa & Nyali Beach",
    country: "Kenya",
    region: "Kenya",
    category: "Coastal",
    tagline: "Swahili Old Town heritage meets breezy North Coast resorts.",
    description:
      "Blend Fort Jesus, Old Town spice markets, and Haller Park with wide sandy beaches along Nyali & Bamburi—easily reached by SGR rail, commercial flight, or charter.",
    bestTime: "Dec – Mar & Jul – Oct",
    minDays: 2,
    recommendedDays: 3,
    parkFeePerAdultUsd: 20,
    feeLabel: "Heritage & marine fees",
    vehiclePerDayUsd: 120,
    distanceFromNairobiKm: 485,
    driveDurationLabel: "4 hrs 30 min SGR / 1 hr flight",
    routeNotes: "Direct SGR Madaraka Express to Miritini Terminus or commercial flight into Moi International Airport (MBA).",
    lat: -4.0435,
    lng: 39.6682,
    highlights: ["Fort Jesus & Old Town walk", "Nyali & Bamburi beaches", "Haller Park sanctuary", "Tamarind Dhow dinner"],
    defaultTransportId: "sgr_economy",
    transportOptions: kenyaCoastTransportOptions(
      "Moi Intl Airport (MBA)",
      "Mombasa SGR Terminus (Miritini)",
      "7 hrs 30 min by road",
      120,
      145,
      2200
    ),
    hotels: [
      { id: "mb-1", name: "PrideInn Paradise Beach", tier: "Budget Resort", stars: 4, nightlyUsd: 125, mealPlan: "All Inclusive", highlight: "Lively family resort with waterpark & beachfront." },
      { id: "mb-2", name: "Voyager Beach Resort", tier: "Mid-Range Resort", stars: 4, nightlyUsd: 205, mealPlan: "All Inclusive", highlight: "Ocean-liner themed favorite in Nyali." },
      { id: "mb-3", name: "Sarova Whitesands Beach Resort", tier: "Luxury Resort", stars: 5, nightlyUsd: 335, mealPlan: "Half Board", highlight: "Expansive beachfront pools & spa along Bamburi." },
    ],
  },
  {
    slug: "malindi-watamu",
    name: "Malindi & Watamu Marine Park",
    country: "Kenya",
    region: "Kenya",
    category: "Coastal",
    tagline: "Turquoise lagoons, sea turtles & Italian-Swahili charm.",
    description:
      "Serene North Coast paradise famed for Watamu’s coral gardens, Gede Ruins, Vasco da Gama Pillar, and fresh coastal cuisine—ideal by direct flight or SGR + scenic coastal drive.",
    bestTime: "Dec – Mar & Jul – Oct",
    minDays: 3,
    recommendedDays: 4,
    parkFeePerAdultUsd: 25,
    feeLabel: "Marine park & heritage fees",
    vehiclePerDayUsd: 135,
    distanceFromNairobiKm: 590,
    driveDurationLabel: "1 hr 15 min flight / 6 hrs 30 min via SGR",
    routeNotes: "Fastest via direct flight to Malindi Airport (MYD), or SGR to Mombasa + 2 hr coastal transfer north.",
    lat: -3.2192,
    lng: 40.1169,
    highlights: ["Watamu Marine Park snorkeling", "Gede Ruins forest walk", "Marafa Hell's Kitchen sunset", "Turtle Bay"],
    defaultTransportId: "domestic_flight",
    transportOptions: kenyaCoastTransportOptions(
      "Malindi Airport (MYD)",
      "Mombasa SGR Terminus (then coastal transfer)",
      "9 hrs 30 min by road",
      135,
      175,
      2650
    ),
    hotels: [
      { id: "mw-1", name: "Turtle Bay Beach Club", tier: "Budget Resort", stars: 4, nightlyUsd: 140, mealPlan: "All Inclusive", highlight: "Direct access to Watamu Marine National Park." },
      { id: "mw-2", name: "Diamonds Dream of Africa", tier: "Mid-Range Resort", stars: 5, nightlyUsd: 260, mealPlan: "All Inclusive", highlight: "Indo-Arabic coastal luxury on Malindi Bay." },
      { id: "mw-3", name: "Hemingways Watamu", tier: "Luxury Resort", stars: 5, nightlyUsd: 430, mealPlan: "Half Board", highlight: "Iconic whitewashed beachfront sanctuary." },
    ],
  },

  // ==================== TANZANIA & ZANZIBAR ====================
  {
    slug: "mount-kilimanjaro",
    name: "Mount Kilimanjaro",
    country: "Tanzania",
    region: "Tanzania",
    category: "Mountain Hike",
    tagline: "Summit Uhuru Peak—the Roof of Africa (5,895 m).",
    description:
      "Guided treks across five distinct climate zones—from rainforest to arctic glacier—via Machame, Marangu, or Lemosho routes with certified mountain crews.",
    bestTime: "Jan – Mar & Jun – Oct",
    minDays: 5,
    recommendedDays: 7,
    parkFeePerAdultUsd: 140,
    feeLabel: "Park & mountain fees",
    vehiclePerDayUsd: 210,
    distanceFromNairobiKm: 325,
    driveDurationLabel: "6 hrs 30 min (or 55 min flight to JRO)",
    routeNotes: "Overland via Namanga One-Stop Border Post into Arusha/Moshi, or direct flight to Kilimanjaro Intl Airport (JRO).",
    lat: -3.0674,
    lng: 37.3556,
    highlights: ["Uhuru Peak summit", "Barranco Wall scramble", "5 ecological zones", "Certified local guides"],
    defaultTransportId: "overland_cross_border",
    transportOptions: [
      {
        id: "overland_cross_border",
        label: "Cross-Border 4×4 Land Cruiser via Namanga",
        shortLabel: "4×4 via Namanga",
        kind: "road",
        pricingBasis: "per_day",
        priceUsd: 210,
        durationLabel: "6 hrs 30 min (incl. border)",
        description: "Direct private road transfer through Namanga border straight to Moshi/Arusha.",
        includesTransfers: false,
      },
      ...flightPackageOptions(
        "Kilimanjaro Intl (JRO)",
        "55 min flight + transfer",
        245,
        520,
        "Moshi trailhead transfer"
      ),
    ],
    hotels: [
      { id: "kl-1", name: "Springlands Hotel Moshi", tier: "Budget Hotel", stars: 3, nightlyUsd: 90, mealPlan: "Half Board", highlight: "Climbers’ hub with pool & gear rental desk." },
      { id: "kl-2", name: "Keys Hotel Moshi", tier: "Mid-Range Hotel", stars: 4, nightlyUsd: 160, mealPlan: "Half Board", highlight: "Comfortable pre- and post-trek recovery rooms." },
      { id: "kl-3", name: "Legendary Lodge Arusha", tier: "Luxury Lodge" as HotelOption["tier"], stars: 5, nightlyUsd: 460, mealPlan: "All Inclusive", highlight: "Private coffee-estate cottages with spa." },
    ],
  },
  {
    slug: "serengeti",
    name: "Serengeti National Park",
    country: "Tanzania",
    region: "Tanzania",
    category: "Safari",
    tagline: "Endless plains & legendary big-cat action.",
    description:
      "World-famous ecosystem stretching north from Ngorongoro to the Mara—renowned for predator-rich kopjes, sweeping horizons, and year-round wildlife density.",
    bestTime: "Jun – Oct & Jan – Feb (Calving)",
    minDays: 3,
    recommendedDays: 5,
    parkFeePerAdultUsd: 115,
    feeLabel: "Park & conservation fees",
    vehiclePerDayUsd: 220,
    distanceFromNairobiKm: 560,
    driveDurationLabel: "10 hrs 30 min (or fly via JRO/Seronera)",
    routeNotes: "Crosses Namanga border via Arusha & Ngorongoro rim, or fly from JKIA to Kilimanjaro/Arusha + park transfer.",
    lat: -2.3333,
    lng: 34.8333,
    highlights: ["Seronera lion prides", "Kopje sunset viewpoints", "Endless golden plains", "Optional Ngorongoro pairing"],
    defaultTransportId: "overland_cross_border",
    transportOptions: [
      {
        id: "overland_cross_border",
        label: "Cross-Border 4×4 Safari Land Cruiser",
        shortLabel: "4×4 Land Cruiser",
        kind: "road",
        pricingBasis: "per_day",
        priceUsd: 220,
        durationLabel: "10 hrs 30 min (overnight Arusha)",
        description: "Private safari cruiser across Namanga, Arusha & Ngorongoro straight into Seronera.",
        includesTransfers: false,
      },
      ...flightPackageOptions(
        "Kilimanjaro / Seronera",
        "2 hrs 30 min fly-in",
        490,
        890,
        "local 4×4 safari game drives"
      ),
    ],
    hotels: [
      { id: "sg-1", name: "Seronera Public Tented Camp", tier: "Budget Camp", stars: 3, nightlyUsd: 120, mealPlan: "Full Board", highlight: "Authentic under-canvas nights in central Serengeti." },
      { id: "sg-2", name: "Kati Kati Tented Camp", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 265, mealPlan: "Full Board", highlight: "Warm mobile camp right in wildlife territory." },
      { id: "sg-3", name: "Four Seasons Safari Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 690, mealPlan: "All Inclusive", highlight: "Infinity pool overlooking a busy elephant waterhole." },
    ],
  },
  {
    slug: "zanzibar",
    name: "Zanzibar Island (Stone Town & Nungwi)",
    country: "Tanzania",
    region: "Tanzania",
    category: "Coastal",
    tagline: "Spice-island heritage, turquoise lagoons & white sands.",
    description:
      "UNESCO-listed Stone Town alleys, Prison Island giant tortoises, Jozani Forest red colobus monkeys, and powder-white sunsets on Nungwi & Kendwa beaches.",
    bestTime: "Jun – Oct & Dec – Feb",
    minDays: 3,
    recommendedDays: 5,
    parkFeePerAdultUsd: 35,
    feeLabel: "Island excursion & conservation fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 560,
    driveDurationLabel: "1 hr 30 min direct flight",
    routeNotes: "Direct return flight from JKIA Nairobi to Abeid Amani Karume Intl Airport (ZNZ) with airport transfers on both ends.",
    lat: -6.1659,
    lng: 39.2026,
    highlights: ["Stone Town spice tour", "Nungwi & Kendwa beaches", "Safari Blue dhow cruise", "Prison Island tortoises"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Zanzibar Airport (ZNZ)",
      "1 hr 30 min flight + transfer",
      290,
      640,
      "coastal resort transfers",
      4800
    ),
    hotels: [
      { id: "zn-1", name: "Amaan Beach Bungalows", tier: "Budget Resort", stars: 3, nightlyUsd: 110, mealPlan: "Bed & Breakfast", highlight: "Vibrant beachfront bungalows right on Nungwi." },
      { id: "zn-2", name: "Riu Palace Zanzibar", tier: "Mid-Range Resort", stars: 4, nightlyUsd: 265, mealPlan: "All Inclusive", highlight: "Clifftop infinity pool & direct beach access." },
      { id: "zn-3", name: "The Residence Zanzibar", tier: "Luxury Resort", stars: 5, nightlyUsd: 540, mealPlan: "All Inclusive", highlight: "Private pool villas along a mile-long sandy bay." },
    ],
  },

  // ==================== UGANDA ====================
  {
    slug: "bwindi",
    name: "Bwindi Impenetrable Forest",
    country: "Uganda",
    region: "Uganda",
    category: "Safari",
    tagline: "Once-in-a-lifetime mountain gorilla trekking.",
    description:
      "Ancient mist-covered rainforest in southwestern Uganda sheltering nearly half of the world’s remaining endangered mountain gorillas.",
    bestTime: "Jun – Aug & Dec – Feb",
    minDays: 3,
    recommendedDays: 4,
    parkFeePerAdultUsd: 200,
    feeLabel: "Gorilla tracking & park fees",
    vehiclePerDayUsd: 210,
    distanceFromNairobiKm: 1120,
    driveDurationLabel: "1 hr 20 min flight (or 2-day overland)",
    routeNotes: "Fastest via return flight to Entebbe/Kihihi with transfers on both ends, or scenic overland via Kisumu & Busia border.",
    lat: -1.0333,
    lng: 29.6833,
    highlights: ["Gorilla trekking permit guidance", "Batwa cultural trail", "Cloud forest birding", "Scenic Lake Bunyonyi"],
    defaultTransportId: "intl_flight",
    transportOptions: [
      ...flightPackageOptions(
        "Entebbe / Kihihi (Uganda)",
        "1 hr 20 min flight + lodge 4×4",
        380,
        780,
        "4×4 forest trailhead transfers"
      ),
      {
        id: "overland_cross_border",
        label: "Overland 4×4 Land Cruiser via Kisumu & Busia",
        shortLabel: "4×4 Overland",
        kind: "road",
        pricingBasis: "per_day",
        priceUsd: 210,
        durationLabel: "2-day overland drive",
        description: "Scenic road expedition across western Kenya and Kampala into southwestern Uganda.",
        includesTransfers: false,
      },
    ],
    hotels: [
      { id: "bw-1", name: "Ride 4 a Woman Cottages", tier: "Budget Camp", stars: 3, nightlyUsd: 95, mealPlan: "Full Board", highlight: "Community-powered stay supporting local women." },
      { id: "bw-2", name: "Mahogany Springs Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 280, mealPlan: "Full Board", highlight: "Serene river suites minutes from Buhoma trailhead." },
      { id: "bw-3", name: "Buhoma Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 520, mealPlan: "All Inclusive", highlight: "Elevated timber chalets right at the forest edge." },
    ],
  },

  // ==================== SOUTHERN AFRICA ====================
  {
    slug: "victoria-falls",
    name: "Victoria Falls (Mosi-oa-Tunya)",
    country: "Zimbabwe / Zambia",
    region: "Southern Africa",
    category: "Cultural",
    tagline: "The Smoke That Thunders across the Zambezi.",
    description:
      "One of the Seven Natural Wonders of the World—paired with Zambezi sunset cruises, helicopter flights, and vibrant cross-border heritage.",
    bestTime: "Feb – May (Peak Flow) & Jul – Oct",
    minDays: 3,
    recommendedDays: 4,
    parkFeePerAdultUsd: 50,
    feeLabel: "Falls entry & activity fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 2850,
    driveDurationLabel: "3 hrs 30 min flight from JKIA",
    routeNotes: "Direct regional flight from JKIA Nairobi to Victoria Falls (VFA) or Livingstone (LVI) with transfers on both ends.",
    lat: -17.9243,
    lng: 25.8572,
    highlights: ["Rainforest viewpoint walk", "Zambezi sunset cruise", "Boma cultural dinner", "Optional bungee/rafting"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Victoria Falls Airport (VFA)",
      "3 hrs 30 min flight + transfer",
      490,
      1150,
      "falls & Zambezi transfers"
    ),
    hotels: [
      { id: "vf-1", name: "Shearwater Explorers Village", tier: "Budget Hotel", stars: 3, nightlyUsd: 105, mealPlan: "Half Board", highlight: "Lively base close to town & falls entrance." },
      { id: "vf-2", name: "Ilala Lodge Hotel", tier: "Mid-Range Hotel", stars: 4, nightlyUsd: 295, mealPlan: "Half Board", highlight: "Closest hotel to the falls with misty views." },
      { id: "vf-3", name: "The Victoria Falls Hotel", tier: "Luxury Hotel", stars: 5, nightlyUsd: 540, mealPlan: "All Inclusive", highlight: "Historic grand colonial hotel overlooking the bridge." },
    ],
  },

  // ==================== NORTH AFRICA ====================
  {
    slug: "egypt-cairo-giza",
    name: "Cairo, Pyramids of Giza & Nile Cruise",
    country: "Egypt",
    region: "North Africa",
    category: "City & Heritage",
    tagline: "Ancient pyramids, the Great Sphinx & timeless Nile sunsets.",
    description:
      "Walk beside the Great Pyramid of Giza, explore the Grand Egyptian Museum, sail a traditional felucca on the Nile, and wander Khan el-Khalili bazaar—with round-trip flights and airport pickups on both the Kenya and Egypt sides.",
    bestTime: "Oct – Apr",
    minDays: 4,
    recommendedDays: 6,
    parkFeePerAdultUsd: 55,
    feeLabel: "Museum & monument entry fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 3540,
    driveDurationLabel: "5 hrs direct flight from JKIA",
    routeNotes: "Direct international flight from JKIA Nairobi to Cairo International Airport (CAI) with private A/C transfers in Kenya & Egypt.",
    lat: 29.9792,
    lng: 31.1342,
    highlights: ["Pyramids of Giza & Sphinx", "Grand Egyptian Museum", "Nile dinner cruise", "Khan el-Khalili bazaar"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Cairo Intl Airport (CAI)",
      "5 hrs flight + A/C transfers",
      540,
      1280,
      "private A/C touring van in Cairo & Giza"
    ),
    hotels: [
      { id: "eg-1", name: "Pyramids View Inn", tier: "Budget Hotel", stars: 3, nightlyUsd: 85, mealPlan: "Bed & Breakfast", highlight: "Rooftop terrace directly facing the Giza Pyramids." },
      { id: "eg-2", name: "Steigenberger Pyramids Cairo", tier: "Mid-Range Hotel", stars: 4, nightlyUsd: 175, mealPlan: "Half Board", highlight: "Modern pool resort minutes from the Grand Museum." },
      { id: "eg-3", name: "Marriott Mena House Cairo", tier: "Luxury Hotel", stars: 5, nightlyUsd: 460, mealPlan: "Half Board", highlight: "Historic palace gardens framed by the Great Pyramid." },
    ],
  },
  {
    slug: "morocco-marrakech",
    name: "Marrakech, Atlas Mountains & Sahara",
    country: "Morocco",
    region: "North Africa",
    category: "City & Heritage",
    tagline: "Vibrant souks, cedar-lined peaks & golden Sahara dunes.",
    description:
      "Immerse yourself in Jemaa el-Fnaa square, tiled riads, Atlas Mountain day trips, and optional stargazing desert camps—flight-inclusive with pickup/drop-off in both Nairobi and Morocco.",
    bestTime: "Mar – May & Sep – Nov",
    minDays: 4,
    recommendedDays: 6,
    parkFeePerAdultUsd: 35,
    feeLabel: "Palace, garden & excursion fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 5620,
    driveDurationLabel: "10 hrs 30 min (1-stop flight from JKIA)",
    routeNotes: "Connecting flight from JKIA Nairobi to Marrakech Menara (RAK) or Casablanca (CMN) with airport transfers on both ends.",
    lat: 31.6295,
    lng: -7.9811,
    highlights: ["Jemaa el-Fnaa & Medina souks", "Majorelle Garden & Bahia Palace", "Atlas Mountains excursion", "Optional Sahara camp"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Marrakech Menara (RAK)",
      "10 hrs 30 min (1-stop) + transfer",
      790,
      1850,
      "private riad & city transfers"
    ),
    hotels: [
      { id: "mo-1", name: "Riad Dar Zaman", tier: "Budget Hotel", stars: 3, nightlyUsd: 95, mealPlan: "Bed & Breakfast", highlight: "Warm courtyard riad tucked inside Marrakech Medina." },
      { id: "mo-2", name: "Les Jardins de la Koutoubia", tier: "Mid-Range Hotel", stars: 5, nightlyUsd: 230, mealPlan: "Half Board", highlight: "Lush palm gardens beside the iconic minaret." },
      { id: "mo-3", name: "La Mamounia Marrakech", tier: "Luxury Hotel", stars: 5, nightlyUsd: 620, mealPlan: "Bed & Breakfast", highlight: "Legendary palace hotel with world-renowned spa." },
    ],
  },

  // ==================== INDIAN OCEAN ISLANDS ====================
  {
    slug: "madagascar-nosy-be",
    name: "Madagascar (Nosy Be & Wildlife Islands)",
    country: "Madagascar",
    region: "Indian Ocean",
    category: "Coastal",
    tagline: "Playful lemurs, turquoise archipelagos & ancient baobabs.",
    description:
      "Discover wildlife found nowhere else on Earth alongside coral-ringed Indian Ocean beaches, vanilla plantations, and island-hopping catamarans.",
    bestTime: "Apr – Nov",
    minDays: 4,
    recommendedDays: 6,
    parkFeePerAdultUsd: 40,
    feeLabel: "Marine & lemur reserve fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 2050,
    driveDurationLabel: "3 hrs 30 min flight from JKIA",
    routeNotes: "Return flight from JKIA Nairobi to Antananarivo (TNR) / Nosy Be (NOS) with airport & boat transfers included.",
    lat: -13.3186,
    lng: 48.2683,
    highlights: ["Lokobe Reserve lemur walks", "Nosy Iranja sandbank", "Whale watching (seasonal)", "Ylang-ylang plantations"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Nosy Be Fascene (NOS)",
      "3 hrs 30 min flight + transfer",
      520,
      1180,
      "airport & island boat transfers"
    ),
    hotels: [
      { id: "mg-1", name: "Orangea Village Hotel", tier: "Budget Resort", stars: 3, nightlyUsd: 105, mealPlan: "Half Board", highlight: "Cozy beachfront bungalows near Bemoko Bay." },
      { id: "mg-2", name: "Ravintsara Wellness Hotel", tier: "Mid-Range Resort", stars: 4, nightlyUsd: 210, mealPlan: "Half Board", highlight: "Tropical garden suites overlooking the lagoon." },
      { id: "mg-3", name: "Andilana Beach Resort", tier: "Luxury Resort", stars: 5, nightlyUsd: 380, mealPlan: "All Inclusive", highlight: "Twin white-sand bays with private reef." },
    ],
  },
  {
    slug: "mauritius",
    name: "Mauritius (Le Morne & Grand Baie)",
    country: "Mauritius",
    region: "Indian Ocean",
    category: "Coastal",
    tagline: "Emerald lagoons, volcanic peaks & barefoot island luxury.",
    description:
      "A favorite East African honeymoon and family escape—featuring the Seven Coloured Earths of Chamarel, catamaran trips to Île aux Cerfs, and calm reef-protected beaches.",
    bestTime: "May – Dec",
    minDays: 4,
    recommendedDays: 6,
    parkFeePerAdultUsd: 30,
    feeLabel: "Island excursion & park fees",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 3090,
    driveDurationLabel: "4 hrs 15 min direct flight from JKIA",
    routeNotes: "Direct flight from JKIA Nairobi to Sir Seewoosagur Ramgoolam Intl Airport (MRU) with round-trip resort transfers.",
    lat: -20.3484,
    lng: 57.5522,
    highlights: ["Île aux Cerfs catamaran cruise", "Chamarel Seven Coloured Earths", "Le Morne sunset", "Coral lagoon snorkeling"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Mauritius Airport (MRU)",
      "4 hrs 15 min flight + transfer",
      610,
      1420,
      "private island resort transfers"
    ),
    hotels: [
      { id: "mu-1", name: "Tarisa Resort & Spa", tier: "Budget Resort", stars: 3, nightlyUsd: 145, mealPlan: "Half Board", highlight: "Beachfront Mauritian charm at Mont Choisy." },
      { id: "mu-2", name: "Long Beach Mauritius", tier: "Mid-Range Resort", stars: 5, nightlyUsd: 295, mealPlan: "Half Board", highlight: "Contemporary east-coast lagoon resort." },
      { id: "mu-3", name: "LUX* Le Morne", tier: "Luxury Resort", stars: 5, nightlyUsd: 560, mealPlan: "All Inclusive", highlight: "Iconic sunset beach beneath Le Morne Brabant." },
    ],
  },

  // ==================== INTERNATIONAL ====================
  {
    slug: "singapore",
    name: "Singapore (Marina Bay & Sentosa)",
    country: "Singapore",
    region: "International",
    category: "City & Heritage",
    tagline: "Futuristic skylines, lush gardens & world-class street food.",
    description:
      "A top international getaway for Kenyan travelers—combining Gardens by the Bay, Universal Studios Sentosa, Night Safari, Marina Bay Sands, and seamless return flights with transfers on both ends.",
    bestTime: "Feb – Apr & Jul – Oct",
    minDays: 4,
    recommendedDays: 6,
    parkFeePerAdultUsd: 65,
    feeLabel: "Attractions & Sentosa passes",
    vehiclePerDayUsd: 0,
    distanceFromNairobiKm: 7450,
    driveDurationLabel: "11 hrs 30 min (1-stop flight from JKIA)",
    routeNotes: "International flight from JKIA Nairobi to Singapore Changi Airport (SIN) with pickup & drop-off in both cities.",
    lat: 1.3521,
    lng: 103.8198,
    highlights: ["Gardens by the Bay & Cloud Forest", "Sentosa Island & Universal Studios", "Marina Bay Sands SkyPark", "Hawker food & Chinatown"],
    defaultTransportId: "intl_flight",
    transportOptions: flightPackageOptions(
      "Singapore Changi (SIN)",
      "11 hrs 30 min (1-stop) + transfer",
      920,
      2350,
      "Changi ↔ city hotel transfers"
    ),
    hotels: [
      { id: "sgp-1", name: "Hotel Boss Singapore", tier: "Budget Hotel", stars: 4, nightlyUsd: 130, mealPlan: "Bed & Breakfast", highlight: "Central MRT-connected base near Kampong Glam." },
      { id: "sgp-2", name: "PARKROYAL COLLECTION Marina Bay", tier: "Mid-Range Hotel", stars: 5, nightlyUsd: 295, mealPlan: "Bed & Breakfast", highlight: "Eco-luxury garden atrium facing the bay." },
      { id: "sgp-3", name: "Marina Bay Sands", tier: "Luxury Hotel", stars: 5, nightlyUsd: 680, mealPlan: "Bed & Breakfast", highlight: "World-famous rooftop infinity pool over the skyline." },
    ],
  },
];

export const SEASON_MULTIPLIERS = {
  low: { label: "Green / Low Season (Apr–May, Nov)", factor: 0.85 },
  shoulder: { label: "Shoulder Season (Mar, Jun)", factor: 1.0 },
  peak: { label: "Peak / Holiday Season (Jul–Oct, Dec–Feb)", factor: 1.25 },
} as const;

export const VEHICLE_MODES = {
  land_cruiser: {
    label: "4×4 Pop-Up Roof Safari Land Cruiser",
    extraPerDay: 0,
    note: "Our flagship overland vehicle—ideal for murram roads & photography.",
  },
  tour_van: {
    label: "Pop-Up Roof Safari Tour Van",
    extraPerDay: -45,
    note: "Budget-friendly comfort for tarmac & well-graded park tracks.",
  },
  fly_drive: {
    label: "Bush Flight + Local 4×4 Game Drives",
    extraPerDay: 165,
    note: "Cut long highway hours with scenic domestic transfers.",
  },
} as const;

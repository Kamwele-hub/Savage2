export interface HotelOption {
  id: string;
  name: string;
  tier: "Budget Camp" | "Mid-Range Lodge" | "Luxury Tented Camp";
  stars: number;
  nightlyUsd: number;
  mealPlan: "Full Board" | "Half Board" | "All Inclusive";
  highlight: string;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: "Kenya" | "Tanzania" | "Uganda" | "Southern Africa";
  category: "Safari" | "Mountain Hike" | "Coastal" | "Cultural" | "Day Trip";
  tagline: string;
  description: string;
  bestTime: string;
  minDays: number;
  recommendedDays: number;
  parkFeePerAdultUsd: number;
  vehiclePerDayUsd: number;
  distanceFromNairobiKm: number;
  driveDurationLabel: string;
  routeNotes: string;
  lat: number;
  lng: number;
  highlights: string[];
  hotels: HotelOption[];
}

export const NAIROBI_HUB = {
  name: "Nairobi HQ (Starting Hub)",
  lat: -1.2921,
  lng: 36.8219,
};

export const USD_TO_KES = 129;

export const ADDONS = [
  {
    id: "balloon",
    name: "Sunrise Hot Air Balloon Safari",
    priceUsd: 450,
    per: "person" as const,
    note: "Includes champagne bush breakfast (available on Mara & Serengeti trips).",
  },
  {
    id: "cultural",
    name: "Maasai / Local Village Cultural Visit",
    priceUsd: 35,
    per: "person" as const,
    note: "Community-led storytelling, traditional dance, and beadwork.",
  },
  {
    id: "photo_guide",
    name: "Pro Wildlife Photography Guide",
    priceUsd: 95,
    per: "day" as const,
    note: "Beanbag mounts, golden-hour positioning, and camera tips.",
  },
  {
    id: "airport_transfer",
    name: "JKIA Private Airport Pickup & Drop-off",
    priceUsd: 55,
    per: "booking" as const,
    note: "Meet-and-greet in Nairobi with chilled bottled water.",
  },
];

export const DESTINATIONS: Destination[] = [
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
    vehiclePerDayUsd: 180,
    distanceFromNairobiKm: 275,
    driveDurationLabel: "5 hrs 30 min by road",
    routeNotes: "Via Mai Mahiu, Great Rift Valley viewpoint, and Narok town (tarmac to Narok, scenic murram into the reserve).",
    lat: -1.4061,
    lng: 35.0169,
    highlights: ["Big Five game drives", "Mara River crossings", "Optional balloon safari", "Maasai cultural visit"],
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
    vehiclePerDayUsd: 165,
    distanceFromNairobiKm: 240,
    driveDurationLabel: "4 hrs 15 min by road",
    routeNotes: "Via Mombasa Highway (A104) to Emali, then scenic tarmac across Kajiado plains into Kimana Gate.",
    lat: -2.6527,
    lng: 37.2606,
    highlights: ["Kilimanjaro sunrise views", "Observation Hill panorama", "Large elephant herds", "400+ bird species"],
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
    vehiclePerDayUsd: 165,
    distanceFromNairobiKm: 330,
    driveDurationLabel: "5 hrs 15 min by road",
    routeNotes: "Via A109 Mombasa Highway through Machakos & Voi (easy link onward to Mombasa/Diani).",
    lat: -2.7793,
    lng: 38.7717,
    highlights: ["Red elephants", "Mzima Springs underwater hide", "Shetani Lava Flows", "Mudanda Rock"],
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
    vehiclePerDayUsd: 110,
    distanceFromNairobiKm: 12,
    driveDurationLabel: "30 min from CBD",
    routeNotes: "Quick morning transfer via Lang'ata Road straight to Main Gate (beats city traffic).",
    lat: -1.3733,
    lng: 36.8581,
    highlights: ["Black rhino sanctuary", "Nairobi skyline backdrop", "Ivory Burning Site", "Giraffe Centre add-on"],
    hotels: [
      { id: "nr-1", name: "Tamarind Tree Hotel", tier: "Budget Camp", stars: 4, nightlyUsd: 115, mealPlan: "Half Board", highlight: "Stylish modern base minutes from Lang'ata Gate." },
      { id: "nr-2", name: "Ole Sereni Hotel", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 185, mealPlan: "Half Board", highlight: "Terrace dining overlooking the park boundary." },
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
    vehiclePerDayUsd: 155,
    distanceFromNairobiKm: 195,
    driveDurationLabel: "3 hrs 45 min by road",
    routeNotes: "Via Thika Superhighway (A2), Sagana, and Nanyuki to Sirimon Gate (tarmac highway all the way).",
    lat: -0.1521,
    lng: 37.3084,
    highlights: ["Point Lenana sunrise", "Lake Michaelson & Gorges Valley", "Giant lobelias", "Equatorial glaciers"],
    hotels: [
      { id: "mk-1", name: "Naro Moru River Lodge", tier: "Budget Camp", stars: 3, nightlyUsd: 88, mealPlan: "Half Board", highlight: "Legendary climbers’ base along a forested river." },
      { id: "mk-2", name: "Mountain Rock Bantu Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 165, mealPlan: "Full Board", highlight: "Cozy highland chalets with fireplace & gardens." },
      { id: "mk-3", name: "Fairmont Mount Kenya Safari Club", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 420, mealPlan: "All Inclusive", highlight: "Iconic luxury estate right on the Equator line." },
    ],
  },
  {
    slug: "mount-kilimanjaro",
    name: "Mount Kilimanjaro (Tanzania)",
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
    vehiclePerDayUsd: 210,
    distanceFromNairobiKm: 325,
    driveDurationLabel: "6 hrs 30 min (incl. border)",
    routeNotes: "Via Namanga One-Stop Border Post into Arusha and Moshi (bring valid passport & yellow fever card).",
    lat: -3.0674,
    lng: 37.3556,
    highlights: ["Uhuru Peak summit", "Barranco Wall scramble", "5 ecological zones", "Certified local guides"],
    hotels: [
      { id: "kl-1", name: "Springlands Hotel Moshi", tier: "Budget Camp", stars: 3, nightlyUsd: 90, mealPlan: "Half Board", highlight: "Climbers’ hub with pool & gear rental desk." },
      { id: "kl-2", name: "Keys Hotel Moshi", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 160, mealPlan: "Half Board", highlight: "Comfortable pre- and post-trek recovery rooms." },
      { id: "kl-3", name: "Legendary Lodge Arusha", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 460, mealPlan: "All Inclusive", highlight: "Private coffee-estate cottages with spa." },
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
    vehiclePerDayUsd: 220,
    distanceFromNairobiKm: 560,
    driveDurationLabel: "10 hrs 30 min (or overnight Arusha)",
    routeNotes: "Crosses Namanga border to Arusha, climbs past Lake Manyara & Ngorongoro rim into Seronera plains.",
    lat: -2.3333,
    lng: 34.8333,
    highlights: ["Seronera lion prides", "Kopje sunset viewpoints", "Endless golden plains", "Optional Ngorongoro pairing"],
    hotels: [
      { id: "sg-1", name: "Seronera Public Tented Camp", tier: "Budget Camp", stars: 3, nightlyUsd: 120, mealPlan: "Full Board", highlight: "Authentic under-canvas nights in central Serengeti." },
      { id: "sg-2", name: "Kati Kati Tented Camp", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 265, mealPlan: "Full Board", highlight: "Warm mobile camp right in wildlife territory." },
      { id: "sg-3", name: "Four Seasons Safari Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 690, mealPlan: "All Inclusive", highlight: "Infinity pool overlooking a busy elephant waterhole." },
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
    vehiclePerDayUsd: 145,
    distanceFromNairobiKm: 165,
    driveDurationLabel: "3 hrs by road",
    routeNotes: "Easy smooth drive along the Nairobi–Nakuru Highway with a stop at the Rift Valley escarpment.",
    lat: -0.3667,
    lng: 36.0833,
    highlights: ["White & black rhinos", "Flamingos & pelicans", "Baboon Cliff lookout", "Makalia Falls"],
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
    vehiclePerDayUsd: 175,
    distanceFromNairobiKm: 345,
    driveDurationLabel: "6 hrs by road",
    routeNotes: "Scenic northern route via Nanyuki, Isiolo, and Archer’s Post.",
    lat: 0.5692,
    lng: 37.5343,
    highlights: ["Samburu Special Five", "Ewaso Ng'iro riverbanks", "Samburu village immersion", "Fewer crowds"],
    hotels: [
      { id: "sb-1", name: "Samburu Simba Lodge", tier: "Budget Camp", stars: 3, nightlyUsd: 120, mealPlan: "Full Board", highlight: "Overlooks Buffalo Springs plains & river." },
      { id: "sb-2", name: "Ashnil Samburu Camp", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 230, mealPlan: "Full Board", highlight: "Riverside luxury tents beneath doum palms." },
      { id: "sb-3", name: "Saruni Samburu", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 540, mealPlan: "All Inclusive", highlight: "Dramatic cliffside villas with 200-mile views." },
    ],
  },
  {
    slug: "diani-beach",
    name: "Diani Beach & Coastal Escape",
    country: "Kenya",
    region: "Kenya",
    category: "Coastal",
    tagline: "Powder-white Indian Ocean sands & coral reefs.",
    description:
      "Unwind after your safari with turquoise waters, Swahili dhow cruises to Wasini Island, dolphin spotting, kite-surfing, and fresh coastal seafood.",
    bestTime: "Dec – Mar & Jul – Oct",
    minDays: 2,
    recommendedDays: 4,
    parkFeePerAdultUsd: 25,
    vehiclePerDayUsd: 130,
    distanceFromNairobiKm: 525,
    driveDurationLabel: "8 hrs 30 min (or SGR train 4.5 hrs)",
    routeNotes: "Via Mombasa Highway (A109) + Likoni Ferry/Dongo Kundu Bypass, or pair with SGR Madaraka Express.",
    lat: -4.2799,
    lng: 39.5947,
    highlights: ["Kisite Marine Park snorkeling", "Sunset dhow sailing", "White-sand beaches", "Shimba Hills day trip"],
    hotels: [
      { id: "db-1", name: "Diani Sea Resort", tier: "Budget Camp", stars: 4, nightlyUsd: 135, mealPlan: "All Inclusive", highlight: "Beachfront Makuti-roof gardens & pool." },
      { id: "db-2", name: "Voyager Beach Resort", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 205, mealPlan: "All Inclusive", highlight: "Family-favorite coastal resort with water sports." },
      { id: "db-3", name: "Swahili Beach Resort", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 380, mealPlan: "Half Board", highlight: "Cascading infinity pools & Swahili architecture." },
    ],
  },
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
    vehiclePerDayUsd: 210,
    distanceFromNairobiKm: 1120,
    driveDurationLabel: "2-day overland (or fly via Entebbe)",
    routeNotes: "Overland via Kisumu & Busia/Malaba border through Kampala, or short flight to Entebbe/Kihihi.",
    lat: -1.0333,
    lng: 29.6833,
    highlights: ["Gorilla trekking permit guidance", "Batwa cultural trail", "Cloud forest birding", "Scenic Lake Bunyonyi"],
    hotels: [
      { id: "bw-1", name: "Ride 4 a Woman Cottages", tier: "Budget Camp", stars: 3, nightlyUsd: 95, mealPlan: "Full Board", highlight: "Community-powered stay supporting local women." },
      { id: "bw-2", name: "Mahogany Springs Lodge", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 280, mealPlan: "Full Board", highlight: "Serene river suites minutes from Buhoma trailhead." },
      { id: "bw-3", name: "Buhoma Lodge", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 520, mealPlan: "All Inclusive", highlight: "Elevated timber chalets right at the forest edge." },
    ],
  },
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
    vehiclePerDayUsd: 190,
    distanceFromNairobiKm: 2850,
    driveDurationLabel: "Fly-in package recommended (3.5 hrs flight)",
    routeNotes: "Direct regional flight from JKIA Nairobi to Livingstone or Victoria Falls + road transfers.",
    lat: -17.9243,
    lng: 25.8572,
    highlights: ["Rainforest viewpoint walk", "Zambezi sunset cruise", "Boma cultural dinner", "Optional bungee/rafting"],
    hotels: [
      { id: "vf-1", name: "Shearwater Explorers Village", tier: "Budget Camp", stars: 3, nightlyUsd: 105, mealPlan: "Half Board", highlight: "Lively base close to town & falls entrance." },
      { id: "vf-2", name: "Ilala Lodge Hotel", tier: "Mid-Range Lodge", stars: 4, nightlyUsd: 295, mealPlan: "Half Board", highlight: "Closest hotel to the falls with misty views." },
      { id: "vf-3", name: "The Victoria Falls Hotel", tier: "Luxury Tented Camp", stars: 5, nightlyUsd: 540, mealPlan: "All Inclusive", highlight: "Historic grand colonial hotel overlooking the bridge." },
    ],
  },
];

export const SEASON_MULTIPLIERS = {
  low: { label: "Green / Low Season (Apr–May, Nov)", factor: 0.85 },
  shoulder: { label: "Shoulder Season (Mar, Jun)", factor: 1.0 },
  peak: { label: "Peak / Migration Season (Jul–Oct, Dec–Feb)", factor: 1.25 },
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

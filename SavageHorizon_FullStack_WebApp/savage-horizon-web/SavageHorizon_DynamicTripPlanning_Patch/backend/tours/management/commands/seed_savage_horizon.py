from django.core.management.base import BaseCommand
from tours.models import Destination, Hotel

SEED_DATA = [
    # Kenya Safaris & Hikes
    ("maasai-mara", "Maasai Mara National Reserve", "Kenya", "Kenya", "Safari", 3, 100, 180, 275, "5 hrs 30 min", -1.4061, 35.0169, [
        ("mm-1", "Lenchada Tourist Camp", "Budget Camp", 3, 95, "Full Board"),
        ("mm-2", "Mara Sopa Lodge", "Mid-Range Lodge", 4, 215, "Full Board"),
        ("mm-3", "Sarova Mara Game Camp", "Luxury Tented Camp", 5, 390, "All Inclusive"),
    ]),
    ("amboseli", "Amboseli National Park", "Kenya", "Kenya", "Safari", 3, 80, 165, 240, "4 hrs 15 min", -2.6527, 37.2606, [
        ("am-1", "AA Lodge Amboseli", "Budget Camp", 3, 110, "Full Board"),
        ("am-2", "Kibo Safari Camp", "Mid-Range Lodge", 4, 210, "Full Board"),
        ("am-3", "Ol Tukai Lodge Amboseli", "Luxury Tented Camp", 5, 365, "All Inclusive"),
    ]),
    ("tsavo", "Tsavo East & West National Parks", "Kenya", "Kenya", "Safari", 3, 60, 165, 330, "5 hrs 15 min", -2.7793, 38.7717, [
        ("ts-1", "Voi Wildlife Lodge", "Budget Camp", 3, 105, "Full Board"),
        ("ts-2", "Ashnil Aruba Lodge", "Mid-Range Lodge", 4, 195, "Full Board"),
        ("ts-3", "Kilaguni Serena Safari Lodge", "Luxury Tented Camp", 5, 325, "Full Board"),
    ]),
    ("nairobi-national-park", "Nairobi National Park", "Kenya", "Kenya", "Day Trip", 1, 45, 110, 12, "30 min", -1.3733, 36.8581, [
        ("nr-1", "Tamarind Tree Hotel", "Budget Hotel", 4, 115, "Half Board"),
        ("nr-2", "Ole Sereni Hotel", "Mid-Range Hotel", 4, 185, "Half Board"),
        ("nr-3", "The Emakoko Lodge", "Luxury Tented Camp", 5, 480, "All Inclusive"),
    ]),
    ("mount-kenya", "Mount Kenya National Park", "Kenya", "Kenya", "Mountain Hike", 4, 65, 155, 195, "3 hrs 45 min", -0.1521, 37.3084, [
        ("mk-1", "Naro Moru River Lodge", "Budget Camp", 3, 88, "Half Board"),
        ("mk-2", "Mountain Rock Bantu Lodge", "Mid-Range Lodge", 4, 165, "Full Board"),
        ("mk-3", "Fairmont Mount Kenya Safari Club", "Luxury Tented Camp", 5, 420, "All Inclusive"),
    ]),
    ("lake-nakuru", "Lake Nakuru National Park", "Kenya", "Kenya", "Safari", 2, 65, 145, 165, "3 hrs", -0.3667, 36.0833, [
        ("ln-1", "Flamingo Hill Tented Camp", "Budget Camp", 3, 115, "Full Board"),
        ("ln-2", "Lake Nakuru Sopa Lodge", "Mid-Range Lodge", 4, 190, "Full Board"),
        ("ln-3", "Sarova Lion Hill Game Lodge", "Luxury Tented Camp", 5, 310, "Full Board"),
    ]),
    ("samburu", "Samburu National Reserve", "Kenya", "Kenya", "Safari", 3, 70, 175, 345, "6 hrs", 0.5692, 37.5343, [
        ("sb-1", "Samburu Simba Lodge", "Budget Camp", 3, 120, "Full Board"),
        ("sb-2", "Ashnil Samburu Camp", "Mid-Range Lodge", 4, 230, "Full Board"),
        ("sb-3", "Saruni Samburu", "Luxury Tented Camp", 5, 540, "All Inclusive"),
    ]),
    # Kenya Coastal Beaches
    ("diani-beach", "Diani Beach & Ukunda", "Kenya", "Kenya", "Coastal", 4, 25, 130, 525, "4 hrs 30 min SGR / 1 hr 15 min flight", -4.2799, 39.5947, [
        ("db-1", "Diani Sea Resort", "Budget Resort", 4, 135, "All Inclusive"),
        ("db-2", "Leopard Beach Resort & Spa", "Mid-Range Resort", 4, 220, "All Inclusive"),
        ("db-3", "Swahili Beach Resort", "Luxury Resort", 5, 380, "Half Board"),
    ]),
    ("mombasa-nyali", "Mombasa & Nyali Beach", "Kenya", "Kenya", "Coastal", 3, 20, 120, 485, "4 hrs 30 min SGR / 1 hr flight", -4.0435, 39.6682, [
        ("mb-1", "PrideInn Paradise Beach", "Budget Resort", 4, 125, "All Inclusive"),
        ("mb-2", "Voyager Beach Resort", "Mid-Range Resort", 4, 205, "All Inclusive"),
        ("mb-3", "Sarova Whitesands Beach Resort", "Luxury Resort", 5, 335, "Half Board"),
    ]),
    ("malindi-watamu", "Malindi & Watamu Marine Park", "Kenya", "Kenya", "Coastal", 4, 25, 135, 590, "1 hr 15 min flight / 6 hrs 30 min via SGR", -3.2192, 40.1169, [
        ("mw-1", "Turtle Bay Beach Club", "Budget Resort", 4, 140, "All Inclusive"),
        ("mw-2", "Diamonds Dream of Africa", "Mid-Range Resort", 5, 260, "All Inclusive"),
        ("mw-3", "Hemingways Watamu", "Luxury Resort", 5, 430, "Half Board"),
    ]),
    # Tanzania & Zanzibar
    ("mount-kilimanjaro", "Mount Kilimanjaro", "Tanzania", "Tanzania", "Mountain Hike", 7, 140, 210, 325, "6 hrs 30 min (or 55 min flight)", -3.0674, 37.3556, [
        ("kl-1", "Springlands Hotel Moshi", "Budget Hotel", 3, 90, "Half Board"),
        ("kl-2", "Keys Hotel Moshi", "Mid-Range Hotel", 4, 160, "Half Board"),
        ("kl-3", "Legendary Lodge Arusha", "Luxury Lodge", 5, 460, "All Inclusive"),
    ]),
    ("serengeti", "Serengeti National Park", "Tanzania", "Tanzania", "Safari", 5, 115, 220, 560, "10 hrs 30 min (or fly-in)", -2.3333, 34.8333, [
        ("sg-1", "Seronera Public Tented Camp", "Budget Camp", 3, 120, "Full Board"),
        ("sg-2", "Kati Kati Tented Camp", "Mid-Range Lodge", 4, 265, "Full Board"),
        ("sg-3", "Four Seasons Safari Lodge", "Luxury Tented Camp", 5, 690, "All Inclusive"),
    ]),
    ("zanzibar", "Zanzibar Island (Stone Town & Nungwi)", "Tanzania", "Tanzania", "Coastal", 5, 35, 0, 560, "1 hr 30 min direct flight", -6.1659, 39.2026, [
        ("zn-1", "Amaan Beach Bungalows", "Budget Resort", 3, 110, "Bed & Breakfast"),
        ("zn-2", "Riu Palace Zanzibar", "Mid-Range Resort", 4, 265, "All Inclusive"),
        ("zn-3", "The Residence Zanzibar", "Luxury Resort", 5, 540, "All Inclusive"),
    ]),
    # Uganda
    ("bwindi", "Bwindi Impenetrable Forest", "Uganda", "Uganda", "Safari", 4, 200, 210, 1120, "1 hr 20 min flight (or 2-day overland)", -1.0333, 29.6833, [
        ("bw-1", "Ride 4 a Woman Cottages", "Budget Camp", 3, 95, "Full Board"),
        ("bw-2", "Mahogany Springs Lodge", "Mid-Range Lodge", 4, 280, "Full Board"),
        ("bw-3", "Buhoma Lodge", "Luxury Tented Camp", 5, 520, "All Inclusive"),
    ]),
    # Southern Africa
    ("victoria-falls", "Victoria Falls (Mosi-oa-Tunya)", "Zimbabwe / Zambia", "Southern Africa", "Cultural", 4, 50, 0, 2850, "3 hrs 30 min flight from JKIA", -17.9243, 25.8572, [
        ("vf-1", "Shearwater Explorers Village", "Budget Hotel", 3, 105, "Half Board"),
        ("vf-2", "Ilala Lodge Hotel", "Mid-Range Hotel", 4, 295, "Half Board"),
        ("vf-3", "The Victoria Falls Hotel", "Luxury Hotel", 5, 540, "All Inclusive"),
    ]),
    # North Africa
    ("egypt-cairo-giza", "Cairo, Pyramids of Giza & Nile Cruise", "Egypt", "North Africa", "City & Heritage", 6, 55, 0, 3540, "5 hrs direct flight from JKIA", 29.9792, 31.1342, [
        ("eg-1", "Pyramids View Inn", "Budget Hotel", 3, 85, "Bed & Breakfast"),
        ("eg-2", "Steigenberger Pyramids Cairo", "Mid-Range Hotel", 4, 175, "Half Board"),
        ("eg-3", "Marriott Mena House Cairo", "Luxury Hotel", 5, 460, "Half Board"),
    ]),
    ("morocco-marrakech", "Marrakech, Atlas Mountains & Sahara", "Morocco", "North Africa", "City & Heritage", 6, 35, 0, 5620, "10 hrs 30 min flight (1-stop)", 31.6295, -7.9811, [
        ("mo-1", "Riad Dar Zaman", "Budget Hotel", 3, 95, "Bed & Breakfast"),
        ("mo-2", "Les Jardins de la Koutoubia", "Mid-Range Hotel", 5, 230, "Half Board"),
        ("mo-3", "La Mamounia Marrakech", "Luxury Hotel", 5, 620, "Bed & Breakfast"),
    ]),
    # Indian Ocean Islands
    ("madagascar-nosy-be", "Madagascar (Nosy Be & Wildlife Islands)", "Madagascar", "Indian Ocean", "Coastal", 6, 40, 0, 2050, "3 hrs 30 min flight from JKIA", -13.3186, 48.2683, [
        ("mg-1", "Orangea Village Hotel", "Budget Resort", 3, 105, "Half Board"),
        ("mg-2", "Ravintsara Wellness Hotel", "Mid-Range Resort", 4, 210, "Half Board"),
        ("mg-3", "Andilana Beach Resort", "Luxury Resort", 5, 380, "All Inclusive"),
    ]),
    ("mauritius", "Mauritius (Le Morne & Grand Baie)", "Mauritius", "Indian Ocean", "Coastal", 6, 30, 0, 3090, "4 hrs 15 min direct flight from JKIA", -20.3484, 57.5522, [
        ("mu-1", "Tarisa Resort & Spa", "Budget Resort", 3, 145, "Half Board"),
        ("mu-2", "Long Beach Mauritius", "Mid-Range Resort", 5, 295, "Half Board"),
        ("mu-3", "LUX* Le Morne", "Luxury Resort", 5, 560, "All Inclusive"),
    ]),
    # International
    ("singapore", "Singapore (Marina Bay & Sentosa)", "Singapore", "International", "City & Heritage", 6, 65, 0, 7450, "11 hrs 30 min flight (1-stop)", 1.3521, 103.8198, [
        ("sgp-1", "Hotel Boss Singapore", "Budget Hotel", 4, 130, "Bed & Breakfast"),
        ("sgp-2", "PARKROYAL COLLECTION Marina Bay", "Mid-Range Hotel", 5, 295, "Bed & Breakfast"),
        ("sgp-3", "Marina Bay Sands", "Luxury Hotel", 5, 680, "Bed & Breakfast"),
    ]),
]


class Command(BaseCommand):
    help = "Seeds all Savage Horizon Adventures destinations and partner hotels into PostgreSQL."

    def handle(self, *args, **options):
        for slug, name, country, region, cat, days, fee, veh, dist, dur, lat, lng, hotels in SEED_DATA:
            dest, _ = Destination.objects.update_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "country": country,
                    "region": region,
                    "category": cat,
                    "tagline": f"Curated {cat.lower()} experience in {name}.",
                    "description": f"Guided {cat.lower()} packages to {name} ({country}) from Nairobi.",
                    "recommended_days": days,
                    "park_fee_usd": fee,
                    "vehicle_per_day_usd": veh,
                    "distance_from_nairobi_km": dist,
                    "drive_duration_label": dur,
                    "lat": lat,
                    "lng": lng,
                },
            )
            for code, hname, tier, stars, rate, meal in hotels:
                Hotel.objects.update_or_create(
                    code=code,
                    defaults={
                        "destination": dest,
                        "name": hname,
                        "tier": tier,
                        "stars": stars,
                        "nightly_usd": rate,
                        "meal_plan": meal,
                    },
                )
        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {len(SEED_DATA)} Savage Horizon destinations & {len(SEED_DATA) * 3} hotels successfully."
            )
        )

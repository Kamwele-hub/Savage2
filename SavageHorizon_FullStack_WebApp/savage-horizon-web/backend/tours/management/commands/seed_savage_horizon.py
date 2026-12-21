from django.core.management.base import BaseCommand
from tours.models import Destination, Hotel

SEED_DATA = [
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
        ("nr-1", "Tamarind Tree Hotel", "Budget Camp", 4, 115, "Half Board"),
        ("nr-2", "Ole Sereni Hotel", "Mid-Range Lodge", 4, 185, "Half Board"),
        ("nr-3", "The Emakoko Lodge", "Luxury Tented Camp", 5, 480, "All Inclusive"),
    ]),
    ("mount-kenya", "Mount Kenya National Park", "Kenya", "Kenya", "Mountain Hike", 4, 65, 155, 195, "3 hrs 45 min", -0.1521, 37.3084, [
        ("mk-1", "Naro Moru River Lodge", "Budget Camp", 3, 88, "Half Board"),
        ("mk-2", "Mountain Rock Bantu Lodge", "Mid-Range Lodge", 4, 165, "Full Board"),
        ("mk-3", "Fairmont Mount Kenya Safari Club", "Luxury Tented Camp", 5, 420, "All Inclusive"),
    ]),
    ("mount-kilimanjaro", "Mount Kilimanjaro", "Tanzania", "Tanzania", "Mountain Hike", 7, 140, 210, 325, "6 hrs 30 min", -3.0674, 37.3556, [
        ("kl-1", "Springlands Hotel Moshi", "Budget Camp", 3, 90, "Half Board"),
        ("kl-2", "Keys Hotel Moshi", "Mid-Range Lodge", 4, 160, "Half Board"),
        ("kl-3", "Legendary Lodge Arusha", "Luxury Tented Camp", 5, 460, "All Inclusive"),
    ]),
]


class Command(BaseCommand):
    help = "Seeds flagship Savage Horizon Adventures destinations and partner hotels into PostgreSQL."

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
                    "description": f"Guided Overland & Safari packages to {name} from Nairobi.",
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
        self.stdout.write(self.style.SUCCESS("Seeded Savage Horizon destinations & hotels successfully."))

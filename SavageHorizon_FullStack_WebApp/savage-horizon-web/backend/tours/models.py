import uuid
from django.db import models


def gen_ref():
    return f"SH-{uuid.uuid4().hex[:6].upper()}"


class Destination(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=140)
    country = models.CharField(max_length=80)
    region = models.CharField(max_length=60)
    category = models.CharField(max_length=60)
    tagline = models.CharField(max_length=200)
    description = models.TextField()
    recommended_days = models.PositiveIntegerField(default=3)
    park_fee_usd = models.DecimalField(max_digits=8, decimal_places=2)
    vehicle_per_day_usd = models.DecimalField(max_digits=8, decimal_places=2)
    distance_from_nairobi_km = models.PositiveIntegerField()
    drive_duration_label = models.CharField(max_length=100)
    lat = models.FloatField()
    lng = models.FloatField()

    def __str__(self):
        return f"{self.name} ({self.country})"


class Hotel(models.Model):
    destination = models.ForeignKey(Destination, related_name="hotels", on_delete=models.CASCADE)
    code = models.CharField(max_length=40, unique=True)
    name = models.CharField(max_length=160)
    tier = models.CharField(max_length=60)
    stars = models.PositiveSmallIntegerField(default=4)
    nightly_usd = models.DecimalField(max_digits=8, decimal_places=2)
    meal_plan = models.CharField(max_length=60, default="Full Board")

    def __str__(self):
        return f"{self.name} — {self.destination.name}"


class Booking(models.Model):
    reference = models.CharField(max_length=16, unique=True, default=gen_ref, editable=False)
    full_name = models.CharField(max_length=140)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    destination_slug = models.SlugField()
    hotel_id = models.CharField(max_length=40)
    days = models.PositiveIntegerField(default=3)
    adults = models.PositiveIntegerField(default=2)
    children = models.PositiveIntegerField(default=0)
    season = models.CharField(max_length=30, default="shoulder")
    vehicle_mode = models.CharField(max_length=40, default="land_cruiser")
    travel_date = models.DateField()
    addons = models.JSONField(default=list, blank=True)
    total_usd = models.DecimalField(max_digits=10, decimal_places=2)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=30, default="confirmed")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.reference} · {self.full_name} ({self.destination_slug})"


class Inquiry(models.Model):
    name = models.CharField(max_length=140)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.subject} — {self.email}"

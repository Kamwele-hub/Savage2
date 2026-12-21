from django.contrib import admin
from .models import Destination, Hotel, Booking, Inquiry

admin.site.register(Destination)
admin.site.register(Hotel)
admin.site.register(Booking)
admin.site.register(Inquiry)

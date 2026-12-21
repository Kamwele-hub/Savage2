from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DestinationViewSet, BookingViewSet, InquiryViewSet

router = DefaultRouter()
router.register("destinations", DestinationViewSet, basename="destination")
router.register("bookings", BookingViewSet, basename="booking")
router.register("inquiries", InquiryViewSet, basename="inquiry")

urlpatterns = [
    path("", include(router.urls)),
]

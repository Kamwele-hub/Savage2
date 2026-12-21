from django.core.cache import cache
from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Destination, Booking, Inquiry
from .serializers import DestinationSerializer, BookingSerializer, InquirySerializer
from .tasks import send_booking_confirmation_email, send_inquiry_notification


class DestinationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Destination.objects.prefetch_related("hotels").all()
    serializer_class = DestinationSerializer
    lookup_field = "slug"

    def list(self, request, *args, **kwargs):
        cache_key = "destinations_list_v1"
        cached = cache.get(cache_key)
        if cached is not None:
            return Response(cached)
        res = super().list(request, *args, **kwargs)
        cache.set(cache_key, res.data, timeout=60 * 15)  # Redis cache 15 min
        return res


class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all().order_by("-created_at")
    serializer_class = BookingSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        booking = serializer.save()
        # Dispatch async Celery confirmation task (Redis broker)
        try:
            send_booking_confirmation_email.delay(
                booking.reference,
                booking.email,
                booking.full_name,
                booking.destination_slug,
                str(booking.total_usd),
            )
        except Exception:
            pass
        return Response(self.get_serializer(booking).data, status=status.HTTP_201_CREATED)


class InquiryViewSet(viewsets.ModelViewSet):
    queryset = Inquiry.objects.all().order_by("-created_at")
    serializer_class = InquirySerializer

    def perform_create(self, serializer):
        inquiry = serializer.save()
        try:
            send_inquiry_notification.delay(inquiry.name, inquiry.email, inquiry.subject)
        except Exception:
            pass

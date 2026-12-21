from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings


@shared_task
def send_booking_confirmation_email(booking_ref: str, recipient: str, full_name: str, dest: str, total_usd: str):
    """Async Celery task executed via Redis broker to email booking confirmations."""
    subject = f"Savage Horizon Adventures — Booking Received ({booking_ref})"
    body = (
        f"Hello {full_name},\n\n"
        f"Thank you for planning your trip with Savage Horizon Adventures Limited!\n"
        f"Reference: {booking_ref}\n"
        f"Destination: {dest}\n"
        f"Estimated Total: USD {total_usd}\n\n"
        f"Our Nairobi safari coordinators will verify lodge availability and reach out shortly.\n\n"
        f"Beyond Every Horizon.\n"
        f"Savage Horizon Adventures Limited"
    )
    send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [recipient], fail_silently=True)
    return f"Confirmation queued for {booking_ref}"


@shared_task
def send_inquiry_notification(name: str, email: str, subject: str):
    """Async notification when a traveler submits the contact form."""
    send_mail(
        f"[Website Inquiry] {subject}",
        f"From: {name} <{email}>\nSubject: {subject}",
        settings.DEFAULT_FROM_EMAIL,
        [settings.DEFAULT_FROM_EMAIL],
        fail_silently=True,
    )
    return f"Inquiry alert sent for {email}"

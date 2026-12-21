import base64
import io
import pyotp
import qrcode
from django.contrib.auth import authenticate, get_user_model
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .models import UserMFAProfile

User = get_user_model()


def _tokens_for(user):
    refresh = RefreshToken.for_user(user)
    return {"refresh": str(refresh), "access": str(refresh.access_token)}


@api_view(["POST"])
@permission_classes([AllowAny])
def register_view(request):
    username = request.data.get("username") or request.data.get("email")
    email = request.data.get("email", "")
    password = request.data.get("password")
    if not username or not password:
        return Response({"error": "email/username and password required"}, status=400)
    if User.objects.filter(username=username).exists():
        return Response({"error": "Account already exists"}, status=400)
    user = User.objects.create_user(username=username, email=email, password=password)
    UserMFAProfile.objects.create(user=user)
    return Response({"user": user.username, "tokens": _tokens_for(user)}, status=status.HTTP_201_CREATED)


@api_view(["POST"])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get("username") or request.data.get("email")
    password = request.data.get("password")
    user = authenticate(username=username, password=password)
    if not user:
        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)
    mfa, _ = UserMFAProfile.objects.get_or_create(user=user)
    if mfa.is_enabled:
        otp_code = request.data.get("otp_code")
        if not otp_code:
            return Response({"mfa_required": True, "detail": "Provide 6-digit TOTP otp_code"}, status=200)
        if not mfa.verify_code(str(otp_code)):
            return Response({"error": "Invalid MFA code"}, status=status.HTTP_401_UNAUTHORIZED)
    return Response({"mfa_required": False, "user": user.username, "tokens": _tokens_for(user)})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def mfa_setup_view(request):
    mfa, _ = UserMFAProfile.objects.get_or_create(user=request.user)
    secret = mfa.ensure_secret()
    uri = pyotp.TOTP(secret).provisioning_uri(
        name=request.user.email or request.user.username,
        issuer_name="Savage Horizon Adventures",
    )
    img = qrcode.make(uri)
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    qr_b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return Response({"secret": secret, "otpauth_uri": uri, "qr_png_base64": qr_b64})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def mfa_verify_enable_view(request):
    code = str(request.data.get("code", "")).strip()
    mfa, _ = UserMFAProfile.objects.get_or_create(user=request.user)
    if mfa.verify_code(code):
        mfa.is_enabled = True
        mfa.save(update_fields=["is_enabled"])
        return Response({"enabled": True, "message": "TOTP MFA enabled successfully."})
    return Response({"error": "Invalid verification code."}, status=400)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def mfa_disable_view(request):
    mfa, _ = UserMFAProfile.objects.get_or_create(user=request.user)
    mfa.is_enabled = False
    mfa.save(update_fields=["is_enabled"])
    return Response({"enabled": False})

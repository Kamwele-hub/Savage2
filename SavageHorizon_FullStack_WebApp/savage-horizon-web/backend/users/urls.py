from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    register_view,
    login_view,
    mfa_setup_view,
    mfa_verify_enable_view,
    mfa_disable_view,
)

urlpatterns = [
    path("register/", register_view),
    path("login/", login_view),
    path("token/refresh/", TokenRefreshView.as_view()),
    path("mfa/setup/", mfa_setup_view),
    path("mfa/enable/", mfa_verify_enable_view),
    path("mfa/disable/", mfa_disable_view),
]

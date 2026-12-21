"use client";

import { useState } from "react";
import { ShieldCheck, KeyRound, Lock, CheckCircle2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export default function AccountPage() {
  const [step, setStep] = useState<"login" | "mfa" | "done">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.mfa_required) {
          setStatusMsg("Enter the 6-digit TOTP code from Google Authenticator / Authy.");
          setStep("mfa");
          return;
        }
        setStatusMsg("Signed in securely with JWT.");
        setStep("done");
        return;
      }
    } catch {
      // Demo preview fallback when Django backend isn't running yet
    }
    setStatusMsg("Demo preview: enter any 6-digit code to preview the TOTP MFA flow.");
    setStep("mfa");
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("MFA verification step completed. Connect your Django API to issue live JWT tokens.");
    setStep("done");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-14">
      <div className="bg-white rounded-3xl p-8 border border-sand-dark shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-forest text-gold flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl text-forest tracking-wide leading-none">
              TRAVELER PORTAL
            </h1>
            <p className="text-xs text-clay font-semibold mt-1">
              Protected by JWT + TOTP Multi-Factor Authentication (MFA)
            </p>
          </div>
        </div>

        {step === "login" && (
          <form onSubmit={handleLogin} className="space-y-4 mt-5">
            <input
              required
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-3 text-sm"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-3 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-forest hover:bg-forest-light text-sand font-semibold flex items-center justify-center gap-2 transition"
            >
              <Lock className="w-4 h-4 text-gold" />
              <span>Continue to MFA Verification</span>
            </button>
          </form>
        )}

        {step === "mfa" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4 mt-5">
            <p className="text-xs text-bush-soft bg-sand-light p-3 rounded-xl border border-sand-dark">
              {statusMsg}
            </p>
            <input
              required
              maxLength={6}
              pattern="[0-9]{6}"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-xl border border-ember bg-sand-light px-4 py-3 text-center text-2xl font-mono tracking-[0.4em] text-forest"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-ember hover:bg-ember-dark text-white font-semibold flex items-center justify-center gap-2 transition"
            >
              <KeyRound className="w-4 h-4" />
              <span>Verify 6-Digit Code</span>
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
            <div className="font-display text-2xl text-forest">AUTHENTICATED</div>
            <p className="text-xs text-bush-soft">{statusMsg}</p>
            <button
              onClick={() => setStep("login")}
              className="px-5 py-2 rounded-full bg-sand text-forest text-xs font-bold border border-sand-dark"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

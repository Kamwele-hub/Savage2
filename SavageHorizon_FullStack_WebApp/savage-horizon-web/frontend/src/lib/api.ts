const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface BookingPayload {
  full_name: string;
  email: string;
  phone: string;
  destination_slug: string;
  hotel_id: string;
  days: number;
  adults: number;
  children: number;
  season: string;
  vehicle_mode: string;
  travel_date: string;
  addons: string[];
  total_usd: number;
  notes?: string;
}

export interface BookingResponse {
  reference: string;
  status: string;
  mode: "live-api" | "offline-demo";
  message: string;
}

export async function submitBooking(payload: BookingPayload): Promise<BookingResponse> {
  try {
    const res = await fetch(`${API_URL}/bookings/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        reference: data.reference,
        status: data.status || "confirmed",
        mode: "live-api",
        message: "Booking saved to PostgreSQL and confirmation email queued via Celery.",
      };
    }
  } catch {
    // Graceful fallback when deployed standalone on Vercel/Netlify before Django backend is connected
  }
  const ref = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
  if (typeof window !== "undefined") {
    const prev = JSON.parse(localStorage.getItem("sh_demo_bookings") || "[]");
    localStorage.setItem("sh_demo_bookings", JSON.stringify([{ reference: ref, ...payload }, ...prev]));
  }
  return {
    reference: ref,
    status: "pending-review",
    mode: "offline-demo",
    message: "Demo mode: booking saved locally. Connect your Django API to store in PostgreSQL & trigger Celery email tasks.",
  };
}

export async function submitInquiry(payload: { name: string; email: string; subject: string; message: string }) {
  try {
    const res = await fetch(`${API_URL}/inquiries/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true, mode: "live-api" as const };
  } catch {
    // fallback
  }
  return { ok: true, mode: "offline-demo" as const };
}

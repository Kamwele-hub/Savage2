"use client";

import { useState } from "react";
import { submitInquiry } from "@/lib/api";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Custom Safari Itinerary");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitInquiry({ name, email, subject, message });
    setSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="text-xs font-bold tracking-[0.22em] text-clay uppercase mb-1">
          Talk To Our Team
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-forest tracking-wide mb-2">
          CONTACT US
        </h1>
        <p className="text-sm text-bush-soft">
          Planning a corporate retreat, honeymoon, school trip, or cross-border expedition? Send us
          a message and our Nairobi coordinators will respond promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-4">
          <div className="bg-forest text-sand rounded-2xl p-6 space-y-4 border border-gold/30">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm text-gold">Nairobi Headquarters</div>
                <div className="text-sm text-sand/85">Nairobi, Kenya · East & Southern Africa</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm text-gold">Email</div>
                <div className="text-sm text-sand/85">bookings@savagehorizon.co.ke</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm text-gold">Phone / WhatsApp</div>
                <div className="text-sm text-sand/85">+254 700 000 000</div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 bg-white rounded-2xl p-6 border border-sand-dark shadow-sm">
          {sent ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
              <div className="font-display text-2xl text-forest">MESSAGE SENT!</div>
              <p className="text-sm text-bush-soft">
                Thank you for reaching out. Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <input
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-2.5 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Tell us about your dream trip, group size, or dates..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-sand-dark bg-sand-light px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-ember hover:bg-ember-dark text-white font-semibold transition"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

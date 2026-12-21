import Link from "next/link";
import { MapPin, Mail, Phone, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest text-sand border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/images/logo-color.png"
              alt="Savage Horizon Adventures Limited"
              className="w-12 h-12 object-contain"
            />
            <div>
              <div className="font-display text-2xl tracking-wider text-sand">
                SAVAGE HORIZON
              </div>
              <div className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
                Adventures Limited
              </div>
            </div>
          </div>
          <p className="font-serif italic text-gold text-base mb-3">Beyond Every Horizon.</p>
          <p className="text-sm text-sand/80 max-w-md leading-relaxed">
            Full-spectrum tourism across Kenya, East Africa, and beyond—welcoming local and
            international travelers of every age, background, and heritage to explore safaris,
            mountain peaks, coastal escapes, and authentic culture.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base tracking-wider text-gold mb-3">EXPLORE</h4>
          <ul className="space-y-2 text-sm text-sand/85">
            <li><Link href="/destinations" className="hover:text-gold transition">Destinations</Link></li>
            <li><Link href="/book" className="hover:text-gold transition">Book a Trip & Calculator</Link></li>
            <li><Link href="/experiences" className="hover:text-gold transition">Safaris & Experiences</Link></li>
            <li><Link href="/about" className="hover:text-gold transition">About Savage Horizon</Link></li>
            <li><Link href="/faq" className="hover:text-gold transition">Travel FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base tracking-wider text-gold mb-3">CONTACT</h4>
          <ul className="space-y-2.5 text-sm text-sand/85">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-ember shrink-0 mt-0.5" />
              <span>Nairobi, Kenya · Operating across East & Southern Africa</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-ember shrink-0" />
              <span>bookings@savagehorizon.co.ke</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-ember shrink-0" />
              <span>+254 700 000 000</span>
            </li>
            <li className="flex items-center gap-2 pt-1 text-gold text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>MFA-Protected Traveler Portal</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/20 bg-forest-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-sand/65 gap-2">
          <span>© 2026 Savage Horizon Adventures Limited. All rights reserved.</span>
          <span>Every Trail. Every Traveler. East Africa & Beyond.</span>
        </div>
      </div>
    </footer>
  );
}

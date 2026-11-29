import { Phone, Zap } from 'lucide-react';
import { practice } from '../../data/practice';

export default function EmergencyStrip() {
  return (
    <div className="bg-crimson-700 py-3 px-4 border-b-2 border-crimson-900" role="alert">
      <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Zap size={16} className="text-gold-400 animate-pulse shrink-0" />
          <span className="text-white font-bold text-xs tracking-wide uppercase">
            Dental Emergency? We Reserve Same-Day Slots — Call Immediately
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href={`tel:${practice.contact.phoneRaw}`}
            className="flex items-center gap-2 bg-white text-crimson-700 font-bold text-xs px-4 py-2 hover:bg-gold-50 transition-colors shadow-[2px_2px_0px_#fbbf24]">
            <Phone size={12} className="animate-pulse" /> {practice.contact.phone}
          </a>
          <a href="/emergencies" className="text-white/70 text-xs hover:text-white transition-colors underline">
            Emergency Guide →
          </a>
        </div>
      </div>
    </div>
  );
}

import { Phone, Zap } from 'lucide-react';
import { practice } from '../../data/practice';

export default function EmergencyStrip() {
  return (
    <div className="bg-dark-gradient py-3 px-4 border-b-2 border-gold/30" role="alert" aria-live="polite">
      <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Zap size={16} className="text-gold-mid animate-pulse-soft shrink-0"/>
          <span className="text-cream/80 font-bold text-xs tracking-wide uppercase">
            Dental Emergency? We Reserve Same-Day Slots — Call Immediately
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href={`tel:${practice.contact.phoneRaw}`}
            className="flex items-center gap-2 bg-red text-white font-bold text-xs px-5 py-2 rounded-pill
                       hover:bg-red-dark transition-colors shadow-warm">
            <Phone size={12}/> {practice.contact.phone}
          </a>
          <a href="/emergencies" className="text-cream/50 text-xs hover:text-cream/80 transition-colors underline">
            Emergency Guide →
          </a>
        </div>
      </div>
    </div>
  );
}

import { practice } from '../../data/practice';

export function EmergencyStrip() {
  return (
    <div className="bg-crimson-700 text-white py-3 px-4" role="alert" aria-label="Dental emergency information">
      <div className="wrap flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span className="text-lg animate-pulse">🚨</span>
          <strong className="text-sm font-bold">Dental Emergency?</strong>
        </div>
        <span className="hidden sm:block text-white/40">|</span>
        <span className="text-white/90 text-sm">
          Call us immediately:{' '}
          <a href={`tel:${practice.contact.phoneRaw}`} className="font-bold underline underline-offset-2 hover:text-gold-300 transition-colors">
            {practice.contact.phone}
          </a>
        </span>
        <span className="hidden sm:block text-white/40">|</span>
        <span className="text-white/70 text-xs">After hours: call main number for voicemail instructions</span>
      </div>
    </div>
  );
}

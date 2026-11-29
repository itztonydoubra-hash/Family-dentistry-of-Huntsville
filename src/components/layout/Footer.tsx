import { Link } from 'react-router-dom';
import { practice } from '../../data/practice';
import { services } from '../../data/services';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-warm text-white" aria-label="Site footer">
      {/* Emergency box */}
      <div className="bg-crimson-700/80 border-b border-crimson-600/40">
        <div className="wrap py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-bounce-soft">🚨</span>
            <div>
              <p className="font-bold text-white text-sm">Dental Emergency?</p>
              <p className="text-white/70 text-xs">Call us immediately — we reserve daily emergency slots</p>
            </div>
          </div>
          <a href={`tel:${practice.contact.phoneRaw}`} className="btn-gold !py-2.5 !px-6 text-sm flex-shrink-0">
            {practice.contact.phone}
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="wrap py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-crimson-700 flex items-center justify-center shadow-crimson">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5.8 4.5 2.5 5.8l1.2 5.2h1.3l.5-2.8c.6.8 1.6 1.3 3 1.3s2.4-.5 3-1.3l.5 2.8H19l1.2-5.2c1.7-1.3 2.5-3.3 2.5-5.8C22.7 5 19.7 2 16.2 2H12z"/>
                </svg>
              </div>
              <div>
                <div className="font-extrabold text-white text-sm leading-tight">Family Dentistry</div>
                <div className="text-gold-400 text-xs font-semibold">of Huntsville</div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              {practice.tagline}. Serving Huntsville, TX and surrounding communities with compassionate, comprehensive dental care.
            </p>
            <div className="flex gap-3">
              <a href={practice.social.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors text-sm font-bold">f</a>
              <a href={practice.social.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors text-sm">📸</a>
              <a href={practice.social.google} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors text-sm">G</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Team', path: '/team' },
                { label: 'New Patients', path: '/new-patients' },
                { label: 'Pricing', path: '/pricing' },
                { label: 'Patient Reviews', path: '/reviews' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Contact', path: '/contact' },
                { label: '🚨 Emergencies', path: '/emergencies' },
              ].map(l => (
                <li key={l.path}>
                  <Link to={l.path} className="text-white/60 hover:text-gold-400 text-sm transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-500 flex-shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Our Services</h3>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s.id}>
                  <Link to={`/services/${s.id}`} className="text-white/60 hover:text-gold-400 text-sm transition-colors flex items-center gap-2">
                    <span className="text-xs">{s.emoji}</span>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${practice.contact.phoneRaw}`} className="flex items-start gap-3 text-white/70 hover:text-gold-400 transition-colors group">
                  <span className="text-gold-500 mt-0.5">📞</span>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Phone</div>
                    <div className="text-sm font-semibold text-white group-hover:text-gold-400">{practice.contact.phone}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${practice.contact.email}`} className="flex items-start gap-3 text-white/70 hover:text-gold-400 transition-colors group">
                  <span className="text-gold-500 mt-0.5">✉️</span>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Email</div>
                    <div className="text-sm text-white/70 group-hover:text-gold-400 break-all">{practice.contact.email}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={practice.address.mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white/70 hover:text-gold-400 transition-colors group">
                  <span className="text-gold-500 mt-0.5">📍</span>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Address</div>
                    <div className="text-sm text-white/70 group-hover:text-gold-400">{practice.address.full}</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <span className="text-gold-500 mt-0.5">🕐</span>
                  <div>
                    <div className="text-xs text-white/40 mb-1">Hours</div>
                    <ul className="space-y-1">
                      {practice.hours.map(h => (
                        <li key={h.day} className="flex justify-between gap-4 text-xs">
                          <span className="text-white/50">{h.day.slice(0, 3)}</span>
                          <span className={h.open ? 'text-white/80' : 'text-white/30'}>{h.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {year} {practice.name}. All rights reserved. Huntsville, TX.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {[
              { label: 'Privacy Policy', path: '/privacy-policy' },
              { label: 'HIPAA Notice', path: '/hipaa-notice' },
              { label: 'Accessibility', path: '/accessibility' },
            ].map(l => (
              <Link key={l.path} to={l.path} className="text-white/40 hover:text-gold-400 text-xs transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

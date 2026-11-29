import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white" role="contentinfo">

      {/* ── Main footer ── */}
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-crimson-700 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden="true">
                  <path d="M16 3C10 3 6 7.5 6 13c0 3.5 1.2 6.5 3 8.5L11 28h2l1-5c.8 1.2 2.2 2 4 2s3.2-.8 4-2l1 5h2l2-6.5c1.8-2 3-5 3-8.5C30 7.5 22 3 16 3z"/>
                </svg>
              </div>
              <div>
                <div className="font-fredoka font-bold text-white text-sm leading-tight">Family Dentistry</div>
                <div className="text-crimson-400 text-[9px] font-bold tracking-widest uppercase">of Huntsville, TX</div>
              </div>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-5 max-w-xs">
              Quality dentistry in a caring, comfortable environment. Serving families across Huntsville, TX and surrounding communities.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'Facebook',  href: practice.social.facebook,  char: 'f' },
                { label: 'Instagram', href: practice.social.instagram, char: 'ig' },
                { label: 'Google',    href: practice.social.google,    char: 'G' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-8 h-8 border border-white/20 flex items-center justify-center text-xs font-bold text-white/40 hover:border-crimson-700 hover:text-white hover:bg-crimson-700 transition-all duration-200">
                  {s.char}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="sans-label text-white/50 mb-5">Navigate</h3>
            <ul className="space-y-2.5">
              {[['/', 'Home'], ['/about', 'About Us'], ['/team', 'Our Team'], ['/services', 'Services'], ['/new-patients', 'New Patients'], ['/pricing', 'Pricing'], ['/reviews', 'Reviews'], ['/faqs', 'FAQs'], ['/emergencies', 'Emergencies'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-white/40 hover:text-crimson-400 text-xs font-medium transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="sans-label text-white/50 mb-5">Services</h3>
            <ul className="space-y-2.5">
              {[['/services/dental-implants', 'Dental Implants'], ['/services/cosmetic-dentistry', 'Cosmetic Dentistry'], ['/services/teeth-whitening', 'Teeth Whitening'], ['/services/dental-cleaning', 'Dental Cleaning'], ['/services/sedation-dentistry', 'Sedation Dentistry'], ['/services/diagnostic-imaging', 'Diagnostic Imaging'], ['/services/dental-treatment', 'General Treatment'], ['/services/pediatric-dentistry', "Children's Dentistry"]].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-white/40 hover:text-gold-400 text-xs font-medium transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="sans-label text-white/50 mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${practice.contact.phoneRaw}`}
                  className="flex items-start gap-3 text-white/40 hover:text-white transition-colors group">
                  <Phone size={13} className="shrink-0 mt-0.5 group-hover:text-crimson-400" />
                  <div>
                    <div className="text-xs font-bold text-white/60 mb-0.5">Phone</div>
                    <div className="text-xs">{practice.contact.phone}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${practice.contact.email}`}
                  className="flex items-start gap-3 text-white/40 hover:text-white transition-colors group">
                  <Mail size={13} className="shrink-0 mt-0.5 group-hover:text-crimson-400" />
                  <div>
                    <div className="text-xs font-bold text-white/60 mb-0.5">Email</div>
                    <div className="text-xs break-all">{practice.contact.email}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={practice.address.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/40 hover:text-white transition-colors group">
                  <MapPin size={13} className="shrink-0 mt-0.5 group-hover:text-crimson-400" />
                  <div>
                    <div className="text-xs font-bold text-white/60 mb-0.5">Address</div>
                    <div className="text-xs">{practice.address.full}</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/40">
                  <Clock size={13} className="shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white/60 mb-1">Hours</div>
                    <div className="space-y-0.5">
                      {practice.hours.filter(h => h.open).slice(0, 5).map(h => (
                        <div key={h.day} className="flex justify-between gap-5 text-xs">
                          <span>{h.day.slice(0, 3)}</span>
                          <span className="text-white/60">{h.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            {/* Emergency box */}
            <Link to="/emergencies"
              className="mt-5 block bg-crimson-700 p-3 hover:bg-crimson-800 transition-colors">
              <div className="text-gold-400 font-bold text-xs mb-0.5">🚨 Dental Emergency?</div>
              <div className="text-white/60 text-xs">Call us — same-day care available.</div>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            © {year} Family Dentistry of Huntsville. All rights reserved. Huntsville, TX.
          </p>
          <div className="flex flex-wrap gap-5">
            {[['/privacy-policy', 'Privacy Policy'], ['/hipaa-notice', 'HIPAA Notice'], ['/accessibility', 'Accessibility']].map(([href, label]) => (
              <Link key={href} to={href} className="text-white/25 hover:text-white/60 text-xs transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

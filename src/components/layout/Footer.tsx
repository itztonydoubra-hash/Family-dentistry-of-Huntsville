import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-gradient text-cream" role="contentinfo">
      {/* Wavy top */}
      <div className="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,0 L0,0 Z" fill="#fffdf5"/>
        </svg>
      </div>

      <div className="wrap pt-24 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cream/10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-red rounded-2xl flex items-center justify-center shadow-warm">
                <svg viewBox="0 0 36 36" className="w-7 h-7 fill-cream" aria-hidden="true">
                  <path d="M18 4C11 4 6 9 6 16c0 4.5 2 8.5 4.5 10.5L12 32h2.5l1-6c.8 1.5 2.5 2.5 4.5 2.5s3.7-1 4.5-2.5l1 6H28l1.5-5.5C32 24.5 30 20.5 30 16c0-7-6-12-12-12z"/>
                  <circle cx="14" cy="17" r="2" fill="#fbbf24"/>
                  <circle cx="22" cy="17" r="2" fill="#fbbf24"/>
                </svg>
              </div>
              <div>
                <div className="font-extrabold text-cream text-sm leading-tight">Family Dentistry</div>
                <div className="text-gold-mid text-[10px] font-bold tracking-widest uppercase">of Huntsville, TX</div>
              </div>
            </div>
            <p className="text-cream/40 text-xs leading-relaxed mb-5 max-w-xs">
              Quality dentistry in a caring, comfortable environment. Serving families across Huntsville, TX and surrounding communities.
            </p>
            <div className="flex gap-3">
              {[
                { label:'Facebook',  href:practice.social.facebook,  c:'f'  },
                { label:'Instagram', href:practice.social.instagram, c:'ig' },
                { label:'Google',    href:practice.social.google,    c:'G'  },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center
                             text-xs font-bold text-cream/40 hover:border-gold hover:text-gold transition-all">
                  {s.c}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-cream/50 text-xs font-bold uppercase tracking-widest mb-5">Navigate</h3>
            <ul className="space-y-2.5">
              {[['/', 'Home'], ['/about', 'About Us'], ['/team', 'Our Team'], ['/services', 'Services'], ['/new-patients', 'New Patients'], ['/pricing', 'Pricing'], ['/reviews', 'Reviews'], ['/faqs', 'FAQs'], ['/emergencies', '🚨 Emergency'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-cream/40 hover:text-gold text-xs font-medium transition-colors
                                            flex items-center gap-1.5 group">
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-cream/50 text-xs font-bold uppercase tracking-widest mb-5">Services</h3>
            <ul className="space-y-2.5">
              {[['/services/dental-implants', 'Dental Implants'], ['/services/cosmetic-dentistry', 'Cosmetic Dentistry'], ['/services/teeth-whitening', 'Teeth Whitening'], ['/services/dental-cleaning', 'Dental Cleaning'], ['/services/sedation-dentistry', 'Sedation Dentistry'], ['/services/diagnostic-imaging', 'Diagnostic Imaging'], ['/services/dental-treatment', 'General Treatment'], ['/services/pediatric-dentistry', "Children's Dentistry"]].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-cream/40 hover:text-gold text-xs font-medium transition-colors
                                            flex items-center gap-1.5 group">
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-cream/50 text-xs font-bold uppercase tracking-widest mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${practice.contact.phoneRaw}`}
                  className="flex items-start gap-3 text-cream/40 hover:text-gold transition-colors group">
                  <Phone size={13} className="shrink-0 mt-0.5 group-hover:text-gold"/>
                  <div>
                    <div className="text-cream/60 text-xs font-bold mb-0.5">Phone</div>
                    <div className="text-xs">{practice.contact.phone}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${practice.contact.email}`}
                  className="flex items-start gap-3 text-cream/40 hover:text-gold transition-colors group">
                  <Mail size={13} className="shrink-0 mt-0.5"/>
                  <div>
                    <div className="text-cream/60 text-xs font-bold mb-0.5">Email</div>
                    <div className="text-xs break-all">{practice.contact.email}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={practice.address.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 text-cream/40 hover:text-gold transition-colors group">
                  <MapPin size={13} className="shrink-0 mt-0.5"/>
                  <div>
                    <div className="text-cream/60 text-xs font-bold mb-0.5">Address</div>
                    <div className="text-xs">{practice.address.full}</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-cream/40">
                  <Clock size={13} className="shrink-0 mt-0.5"/>
                  <div>
                    <div className="text-cream/60 text-xs font-bold mb-1.5">Office Hours</div>
                    <div className="space-y-0.5">
                      {practice.hours.filter(h => h.open).slice(0,5).map(h => (
                        <div key={h.day} className="flex justify-between gap-5 text-xs">
                          <span>{h.day.slice(0,3)}</span>
                          <span className="text-cream/60">{h.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <Link to="/emergencies"
              className="mt-5 flex items-center gap-2 bg-red text-white text-xs font-bold
                         px-4 py-3 rounded-2xl hover:bg-red-dark transition-colors">
              🚨 Dental Emergency? Call Now
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/25 text-xs">
            © {year} Family Dentistry of Huntsville. All rights reserved. Huntsville, TX.
          </p>
          <div className="flex flex-wrap gap-5">
            {[['/privacy-policy','Privacy Policy'],['/hipaa-notice','HIPAA Notice'],['/accessibility','Accessibility']].map(([href,label]) => (
              <Link key={href} to={href} className="text-cream/25 hover:text-cream/60 text-xs transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

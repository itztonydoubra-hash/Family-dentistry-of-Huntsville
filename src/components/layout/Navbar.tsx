import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

const NAV = [
  { label: 'About',        href: '/about' },
  {
    label: 'Services', href: '/services',
    children: [
      { label: 'All Services',         href: '/services' },
      { label: 'Dental Implants',      href: '/services/dental-implants' },
      { label: 'Cosmetic Dentistry',   href: '/services/cosmetic-dentistry' },
      { label: 'Teeth Whitening',      href: '/services/teeth-whitening' },
      { label: 'Dental Cleanings',     href: '/services/dental-cleaning' },
      { label: 'Sedation Dentistry',   href: '/services/sedation-dentistry' },
      { label: 'Diagnostic Imaging',   href: '/services/diagnostic-imaging' },
      { label: 'General Treatment',    href: '/services/dental-treatment' },
      { label: "Children's Dentistry", href: '/services/pediatric-dentistry' },
    ],
  },
  { label: 'Our Team',     href: '/team' },
  { label: 'New Patients', href: '/new-patients' },
  { label: 'Pricing',      href: '/pricing' },
  { label: 'Emergencies',  href: '/emergencies', urgent: true },
  { label: 'Contact',      href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [loc.pathname]);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-crimson-700 text-white text-xs py-2 px-4">
        <div className="wrap flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse inline-block" />
            <span className="font-semibold tracking-wide">Now Welcoming New Patients in Huntsville, TX</span>
          </span>
          <a href={`tel:${practice.contact.phoneRaw}`}
            className="flex items-center gap-1.5 font-bold hover:text-gold-300 transition-colors">
            <Phone size={11} /> {practice.contact.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 backdrop-blur-xl shadow-[0_1px_0_#e5e5e5]' : 'bg-cream'
      }`}>
        <div className="wrap">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/" aria-label="Family Dentistry of Huntsville" className="flex items-center gap-3 group">
              {/* Tooth monogram */}
              <div className="w-12 h-12 bg-crimson-700 flex items-center justify-center group-hover:bg-crimson-800 transition-colors">
                <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true">
                  <path d="M16 3C10 3 6 7.5 6 13c0 3.5 1.2 6.5 3 8.5L11 28h2l1-5c.8 1.2 2.2 2 4 2s3.2-.8 4-2l1 5h2l2-6.5c1.8-2 3-5 3-8.5C30 7.5 22 3 16 3z"/>
                </svg>
              </div>
              <div>
                <div className="font-fredoka font-bold text-ink text-[15px] leading-tight">Family Dentistry</div>
                <div className="sans-label text-crimson-700 text-[9px] leading-tight">of Huntsville, TX</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center">
              {NAV.map(link => (
                <div key={link.href} className="relative group"
                  onMouseEnter={() => link.children && setDropdown(link.href)}
                  onMouseLeave={() => setDropdown(null)}>

                  {link.children ? (
                    <button className={`flex items-center gap-1 px-4 py-2 text-[13px] font-semibold transition-colors hover-underline ${
                      loc.pathname.startsWith('/services') ? 'text-crimson-700' : 'text-ink hover:text-crimson-700'
                    }`}>
                      {link.label} <ChevronDown size={12} className={`transition-transform ${dropdown === link.href ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link to={link.href} className={`block px-4 py-2 text-[13px] font-semibold transition-colors hover-underline ${
                      link.urgent ? 'text-crimson-700 font-bold'
                      : loc.pathname === link.href ? 'text-crimson-700'
                      : 'text-ink hover:text-crimson-700'
                    }`}>
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown — editorial style */}
                  {link.children && dropdown === link.href && (
                    <div className="absolute top-full left-0 w-56 bg-white border border-gray-100 shadow-float py-2 z-50 animate-slide-up">
                      {link.children.map(child => (
                        <Link key={child.href} to={child.href}
                          className="flex items-center justify-between px-5 py-2.5 text-[13px] font-medium text-gray-700 hover:text-crimson-700 hover:bg-crimson-50 transition-colors group/item">
                          {child.label}
                          <ArrowRight size={12} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${practice.contact.phoneRaw}`}
                className="flex items-center gap-2 text-[13px] font-semibold text-ink hover:text-crimson-700 transition-colors">
                <Phone size={14} /> {practice.contact.phone}
              </a>
              <Link to="/contact#book" className="btn-primary text-[13px] px-5 py-2.5">
                Book Appointment <ArrowRight size={14} />
              </Link>
            </div>

            {/* Mobile */}
            <button onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-ink hover:text-crimson-700 transition-colors"
              aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="lg:hidden bg-white border-t border-gray-100 animate-slide-up">
            <div className="wrap py-6 space-y-1">
              <div className="bg-crimson-50 border-l-4 border-crimson-700 px-4 py-3 mb-4">
                <span className="text-xs font-bold text-crimson-700 tracking-widest uppercase">Welcoming New Patients</span>
              </div>
              {NAV.map(link => (
                <div key={link.href}>
                  <Link to={link.href} className={`block px-3 py-3 text-sm font-semibold transition-colors ${
                    link.urgent ? 'text-crimson-700' : 'text-ink hover:text-crimson-700'
                  }`}>{link.label}</Link>
                  {link.children && (
                    <div className="ml-5 space-y-0.5 border-l-2 border-gold-200 pl-4">
                      {link.children.slice(1).map(c => (
                        <Link key={c.href} to={c.href}
                          className="block py-1.5 text-xs text-gray-500 hover:text-crimson-700 transition-colors">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-2 border-t border-gray-100">
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline w-full justify-center text-xs py-3">
                  <Phone size={13} /> {practice.contact.phone}
                </a>
                <Link to="/contact#book" className="btn-primary w-full justify-center text-xs py-3">
                  Book Appointment <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

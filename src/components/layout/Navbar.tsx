import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, Calendar, ArrowUpRight } from 'lucide-react';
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
  { label: '🚨 Emergency', href: '/emergencies', urgent: true },
  { label: 'Contact',      href: '/contact' },
];

export default function Navbar() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string|null>(null);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [loc.pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-xl shadow-lift border-b border-sand/40'
          : 'bg-cream'
      }`}
      role="navigation" aria-label="Main navigation"
    >
      {/* Top pill bar */}
      <div className="bg-red text-white py-2 px-4">
        <div className="wrap flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-mid animate-pulse-soft inline-block"/>
            <span className="text-xs font-semibold tracking-wide">Now Welcoming New Patients — Huntsville, TX</span>
          </div>
          <a href={`tel:${practice.contact.phoneRaw}`}
             className="hidden sm:flex items-center gap-1.5 text-xs font-bold hover:text-gold-mid transition-colors">
            <Phone size={11}/> {practice.contact.phone}
          </a>
        </div>
      </div>

      <div className="wrap">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Family Dentistry of Huntsville">
            {/* Tooth mark */}
            <div className="relative w-12 h-12 flex-shrink-0">
              <div className="w-12 h-12 bg-red rounded-2xl flex items-center justify-center
                              group-hover:bg-red-dark transition-colors shadow-warm">
                <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
                  <path d="M18 4C11 4 6 9 6 16c0 4.5 2 8.5 4.5 10.5L12 32h2.5l1-6c.8 1.5 2.5 2.5 4.5 2.5s3.7-1 4.5-2.5l1 6H28l1.5-5.5C32 24.5 30 20.5 30 16c0-7-6-12-12-12z" fill="white"/>
                  <circle cx="14" cy="17" r="2" fill="#fbbf24"/>
                  <circle cx="22" cy="17" r="2" fill="#fbbf24"/>
                </svg>
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-mid rounded-full border-2 border-cream animate-pulse-soft"/>
            </div>
            <div>
              <div className="font-extrabold text-ink text-[15px] leading-tight tracking-tight">Family Dentistry</div>
              <div className="text-red text-[10px] font-bold tracking-widest uppercase leading-tight">of Huntsville, TX</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV.map(link => (
              <div key={link.href} className="relative"
                onMouseEnter={() => link.children && setDropdown(link.href)}
                onMouseLeave={() => setDropdown(null)}>

                {link.children ? (
                  <button className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    loc.pathname.startsWith('/services') ? 'bg-red-light text-red' : 'text-ink/70 hover:text-ink hover:bg-cream-dark'
                  }`}>
                    {link.label}
                    <ChevronDown size={13} className={`transition-transform ${dropdown===link.href?'rotate-180':''}`}/>
                  </button>
                ) : (
                  <Link to={link.href} className={`block px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    link.urgent ? 'bg-red-light text-red hover:bg-red hover:text-white'
                    : loc.pathname === link.href ? 'bg-red-light text-red'
                    : 'text-ink/70 hover:text-ink hover:bg-cream-dark'
                  }`}>
                    {link.label}
                  </Link>
                )}

                {/* Dropdown */}
                {link.children && dropdown === link.href && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-3xl shadow-lift-lg border border-sand/30 py-3 z-50 animate-slide-up">
                    {link.children.map(child => (
                      <Link key={child.href} to={child.href}
                        className="flex items-center justify-between px-5 py-2.5 text-sm font-medium text-ink/70 hover:text-red hover:bg-red-light rounded-2xl mx-2 transition-all group/item">
                        {child.label}
                        <ArrowUpRight size={13} className="opacity-0 group-hover/item:opacity-100 transition-opacity"/>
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
               className="flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-red transition-colors">
              <Phone size={14}/> {practice.contact.phone}
            </a>
            <Link to="/contact#book" className="btn-red text-sm px-6 py-3">
              <Calendar size={14}/> Book Now
            </Link>
          </div>

          {/* Mobile */}
          <button onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-xl text-ink hover:bg-cream-dark transition-colors"
            aria-label="Toggle menu">
            {open ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-cream border-t border-sand/30 animate-slide-up">
          <div className="wrap py-5 space-y-1">
            <div className="bg-red-light rounded-2xl px-4 py-3 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red animate-pulse-soft"/>
              <span className="text-xs font-bold text-red">New Patients Welcome in Huntsville, TX</span>
            </div>
            {NAV.map(link => (
              <div key={link.href}>
                <Link to={link.href} className={`block px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                  link.urgent ? 'text-red bg-red-light' : 'text-ink hover:bg-cream-dark'
                }`}>{link.label}</Link>
                {link.children && (
                  <div className="ml-4 mt-1 pl-4 border-l-2 border-gold-light space-y-1">
                    {link.children.slice(1).map(c => (
                      <Link key={c.href} to={c.href}
                        className="block py-1.5 text-xs font-medium text-ink/60 hover:text-red transition-colors">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-2 border-t border-sand/30">
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-cream w-full text-xs py-3">
                <Phone size={13}/> {practice.contact.phone}
              </a>
              <Link to="/contact#book" className="btn-red w-full text-xs py-3">
                <Calendar size={13}/> Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

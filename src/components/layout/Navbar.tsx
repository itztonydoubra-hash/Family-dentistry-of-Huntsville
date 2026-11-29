import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { practice } from '../../data/practice';
import { services } from '../../data/services';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Our Team', path: '/team' },
    { label: 'New Patients', path: '/new-patients' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Reviews', path: '/reviews' },
    { label: 'FAQs', path: '/faqs' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-crimson-950 text-white text-xs py-2">
        <div className="wrap flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gold-300 font-semibold">
              <span>⭐</span> Now Accepting New Patients
            </span>
            <span className="text-white/60">|</span>
            <a href={`tel:${practice.contact.phoneRaw}`} className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
              {practice.contact.phone}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-white/70">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
              Huntsville, TX
            </span>
            <span className="text-white/60">|</span>
            <a href={practice.social.facebook} className="text-white/70 hover:text-gold-400 transition-colors">FB</a>
            <a href={practice.social.instagram} className="text-white/70 hover:text-gold-400 transition-colors">IG</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white shadow-card-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'}`}>
        <div className="wrap">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-crimson-700 flex items-center justify-center shadow-crimson group-hover:shadow-crimson-lg transition-all duration-300">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5.8 4.5 2.5 5.8l1.2 5.2h1.3l.5-2.8c.6.8 1.6 1.3 3 1.3s2.4-.5 3-1.3l.5 2.8H19l1.2-5.2c1.7-1.3 2.5-3.3 2.5-5.8C22.7 5 19.7 2 16.2 2H12z"/>
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-extrabold text-charcoal text-sm lg:text-base tracking-tight">Family Dentistry</div>
                <div className="font-semibold text-gold-600 text-xs tracking-wide">of Huntsville</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive(link.path)
                      ? 'text-crimson-700 bg-crimson-50'
                      : 'text-charcoal hover:text-crimson-700 hover:bg-crimson-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive('/services')
                      ? 'text-crimson-700 bg-crimson-50'
                      : 'text-charcoal hover:text-crimson-700 hover:bg-crimson-50'
                  }`}
                >
                  Services
                  <svg className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-card-lg border border-gray-100 py-2 z-50 animate-scale-in">
                    <Link to="/services" className="block px-4 py-2.5 text-sm font-bold text-crimson-700 hover:bg-crimson-50 transition-colors border-b border-gray-100 mb-1">
                      All Services →
                    </Link>
                    {services.map(s => (
                      <Link
                        key={s.id}
                        to={`/services/${s.id}`}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal hover:bg-crimson-50 hover:text-crimson-700 transition-colors"
                      >
                        <span className="text-lg">{s.emoji}</span>
                        <span className="font-medium">{s.name}</span>
                        {s.popular && <span className="ml-auto text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded-full font-semibold">Popular</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Emergency link */}
              <Link
                to="/emergencies"
                className={`px-3 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
                  isActive('/emergencies')
                    ? 'text-white bg-crimson-700'
                    : 'text-crimson-700 hover:text-white hover:bg-crimson-700'
                }`}
              >
                🚨 Emergencies
              </Link>

              <Link
                to="/contact"
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive('/contact')
                    ? 'text-crimson-700 bg-crimson-50'
                    : 'text-charcoal hover:text-crimson-700 hover:bg-crimson-50'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-crimson !py-2.5 !px-5 text-xs">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                Call Us
              </a>
              <Link to="/contact" className="btn-crimson !py-2.5 !px-5 text-xs">
                Book Appointment
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden p-2 rounded-lg text-charcoal hover:bg-crimson-50 transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
                <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 bg-current rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="xl:hidden border-t border-gray-100 bg-white shadow-card-lg">
            <div className="wrap py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive(link.path) ? 'bg-crimson-50 text-crimson-700' : 'text-charcoal hover:bg-crimson-50 hover:text-crimson-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">Services</div>
              <Link to="/services" className="block px-4 py-3 rounded-xl text-sm font-bold text-crimson-700 hover:bg-crimson-50">All Services →</Link>
              {services.map(s => (
                <Link key={s.id} to={`/services/${s.id}`} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-charcoal hover:bg-crimson-50 hover:text-crimson-700">
                  <span>{s.emoji}</span><span>{s.name}</span>
                </Link>
              ))}
              <Link to="/emergencies" className="block px-4 py-3 rounded-xl text-sm font-bold text-crimson-700 bg-crimson-50 mt-2">
                🚨 Dental Emergencies
              </Link>
              <Link to="/contact" className="block px-4 py-3 rounded-xl text-sm font-semibold text-charcoal hover:bg-crimson-50 hover:text-crimson-700">Contact</Link>
              <div className="flex gap-3 pt-3 pb-2">
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-crimson flex-1 !py-3 text-xs">Call Us</a>
                <Link to="/contact" className="btn-crimson flex-1 !py-3 text-xs">Book Appointment</Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

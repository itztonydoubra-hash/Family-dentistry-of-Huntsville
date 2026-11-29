import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { practice } from '../../data/practice';

export default function FloatingUI() {
  const [scrolled,  setScrolled]  = useState(false);
  const [progress,  setProgress]  = useState(0);

  useEffect(() => {
    const fn = () => {
      const y   = window.scrollY;
      const doc = document.documentElement;
      setProgress((y / (doc.scrollHeight - doc.clientHeight)) * 100);
      setScrolled(y > 400);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }}
        role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}/>

      {/* WhatsApp */}
      <a href={`https://wa.me/${practice.contact.sms}?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Family%20Dentistry%20of%20Huntsville.`}
        target="_blank" rel="noopener noreferrer" className="wa-btn" aria-label="WhatsApp us">
        <MessageCircle size={22}/>
      </a>

      {/* Click-to-call mobile */}
      <a href={`tel:${practice.contact.phoneRaw}`}
        className="fixed bottom-24 right-5 z-50 w-13 h-13 w-12 h-12 bg-red text-white rounded-full
                   flex items-center justify-center shadow-warm-lg hover:scale-110 transition-transform md:hidden"
        aria-label={`Call ${practice.contact.phone}`}>
        <Phone size={20}/>
      </a>

      {/* Scroll to top */}
      {scrolled && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-5 z-50 w-10 h-10 bg-cream border-2 border-red text-red
                     rounded-full flex items-center justify-center shadow-warm
                     hover:bg-red hover:text-white hover:-translate-y-0.5 transition-all duration-300
                     hidden md:flex"
          aria-label="Scroll to top">
          <ArrowUp size={15}/>
        </button>
      )}
    </>
  );
}

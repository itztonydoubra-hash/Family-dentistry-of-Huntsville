import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { practice } from '../../data/practice';
import { services } from '../../data/services';

interface BookingForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  patientType: 'new' | 'existing';
}

export function Hero() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState<BookingForm>({
    name: '', phone: '', email: '', service: '', date: '', patientType: 'new',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero section">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop&q=85')" }}
        role="presentation"
      />
      {/* Overlay */}
      <div className="bg-hero absolute inset-0" />

      {/* Animated circles */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full border-2 border-crimson-500/20 animate-spin-slow pointer-events-none" />
      <div className="absolute top-40 left-20 w-48 h-48 rounded-full border border-gold-500/20 animate-float pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border-2 border-gold-400/10 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-crimson-500/5 animate-float-slow pointer-events-none" />

      <div className="wrap relative z-10 w-full py-24 lg:py-32" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className={`text-white transition-all duration-700 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-2 mb-6">
              <span className="text-gold-400 text-sm">⭐</span>
              <span className="text-gold-300 text-xs font-bold tracking-wide uppercase">Huntsville's Trusted Family Dentist</span>
            </div>

            <h1 className="display-xl text-white mb-6 text-balance">
              Exceptional Dental Care for{' '}
              <span className="text-gradient-gold">Your Whole Family</span>
            </h1>

            <p className="body-lg text-white/80 mb-8 max-w-lg">
              {practice.tagline}. Proudly serving Huntsville, TX with compassionate, state-of-the-art dentistry for every member of your family.
            </p>

            {/* Features */}
            <ul className="space-y-3 mb-10">
              {[
                'Family & Cosmetic Dentistry',
                'Dental Implants',
                'Sedation Available',
                'All Ages Welcome',
                'State-of-the-Art Technology',
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-white/90 text-sm font-medium">
                  <div className="w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                  </div>
                  {feat}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/contact" className="btn-gold text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>
                Book Appointment
              </Link>
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                Call Us Now
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-white/20">
              <div className="flex items-center gap-2">
                <div className="flex text-gold-400">{'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}</div>
                <span className="text-white/70 text-sm">5-Star Rating</span>
              </div>
              <div className="text-white/40">|</div>
              <div className="text-white/70 text-sm flex items-center gap-1.5">
                <span>📍</span> Huntsville, TX
              </div>
              <div className="text-white/40">|</div>
              <div className="text-white/70 text-sm flex items-center gap-1.5">
                <span>👨‍👩‍👧‍👦</span> All Ages Welcome
              </div>
            </div>
          </div>

          {/* Right column — Booking form */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            <div className="glass rounded-3xl p-7 shadow-card-lg">
              <div className="mb-6">
                <h2 className="text-white font-extrabold text-xl mb-1">Book Your Appointment</h2>
                <p className="text-white/60 text-sm">We'll confirm within one business day</p>
              </div>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">Request Received!</h3>
                  <p className="text-white/60 text-sm mb-4">Thank you! We'll be in touch shortly to confirm your appointment.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-gold !py-2.5 text-sm">Book Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 text-xs font-semibold mb-1.5" htmlFor="hero-name">Full Name *</label>
                      <input id="hero-name" name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Your full name" className="field-dark" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-semibold mb-1.5" htmlFor="hero-phone">Phone *</label>
                      <input id="hero-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="(936) XXX-XXXX" className="field-dark" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5" htmlFor="hero-email">Email</label>
                    <input id="hero-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="field-dark" />
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5" htmlFor="hero-service">Service Needed</label>
                    <select id="hero-service" name="service" value={form.service} onChange={handleChange} className="field-dark">
                      <option value="">Select a service...</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.emoji} {s.name}</option>)}
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5" htmlFor="hero-date">Preferred Date</label>
                    <input id="hero-date" name="date" type="date" value={form.date} onChange={handleChange} className="field-dark" min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <fieldset>
                      <legend className="block text-white/70 text-xs font-semibold mb-2">Patient Type</legend>
                      <div className="flex gap-4">
                        {(['new', 'existing'] as const).map(pt => (
                          <label key={pt} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="patientType"
                              value={pt}
                              checked={form.patientType === pt}
                              onChange={handleChange}
                              className="accent-gold-500"
                            />
                            <span className="text-white/80 text-sm capitalize">{pt} Patient</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                  <button type="submit" className="btn-gold w-full text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>
                    Request Appointment
                  </button>
                  <p className="text-white/40 text-xs text-center">
                    🔒 Your information is private and secure. No PHI stored.
                  </p>
                </form>
              )}
            </div>

            {/* Floating badge */}
            <div className="mt-4 flex justify-end">
              <div className="bg-gold-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-gold animate-bounce-soft">
                ✅ New Patients Welcome!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-soft">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
      </div>
    </section>
  );
}

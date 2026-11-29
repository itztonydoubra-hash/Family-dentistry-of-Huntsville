import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Star, CheckCircle, Calendar } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Hero() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '' });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="bg-cream overflow-hidden" aria-label="Welcome" id="main-content">
      {/* ── TOP SPLIT HERO ── */}
      <div className="grid lg:grid-cols-2 min-h-[92vh]">

        {/* LEFT — editorial dark panel */}
        <div className="bg-ink relative flex flex-col justify-between p-8 md:p-14 lg:p-16 overflow-hidden">

          {/* Background texture dots */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          {/* Top label */}
          <div className="relative z-10 flex items-center gap-3">
            <span className="accent-line block" />
            <span className="sans-label text-gold-400">Huntsville, TX</span>
          </div>

          {/* Main headline */}
          <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
            <h1 className="font-fredoka text-white leading-[0.95] tracking-tight">
              <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl block">Your</span>
              <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl block italic text-gold-400">Family</span>
              <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl block">Deserves</span>
              <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl block text-crimson-400">the Best.</span>
            </h1>

            <p className="mt-8 text-white/60 text-base sm:text-lg leading-relaxed max-w-sm font-light">
              Quality dentistry in a caring, comfortable environment — serving families across Huntsville, TX.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#book" onClick={e => { e.preventDefault(); document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-3 bg-crimson-700 text-white font-bold text-sm px-7 py-4
                           shadow-[4px_4px_0px_#f59e0b] hover:shadow-[2px_2px_0px_#f59e0b]
                           hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200">
                Book Appointment <ArrowRight size={16} />
              </a>
              <a href={`tel:${practice.contact.phoneRaw}`}
                className="inline-flex items-center gap-3 border-2 border-white/30 text-white font-bold text-sm px-7 py-4
                           hover:border-gold-400 hover:text-gold-400 transition-all duration-200">
                <Phone size={15} /> Call Us
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center gap-5 mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold-400 text-gold-400" />)}
                </div>
                <span className="text-white/60 text-xs">5-Star Rated</span>
              </div>
              <div className="w-px h-5 bg-white/20" />
              <div className="text-white/60 text-xs">Huntsville, TX 🤠</div>
              <div className="w-px h-5 bg-white/20" />
              <div className="text-white/60 text-xs">All Ages Welcome</div>
            </div>
          </div>

          {/* Bottom rating badge */}
          <div className="relative z-10 inline-flex items-center gap-3 border border-white/15 bg-white/5 px-5 py-3 self-start">
            <div className="text-3xl font-fredoka font-bold text-white">5.0</div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-gold-400 text-gold-400" />)}
              </div>
              <div className="text-white/50 text-[11px]">Google Reviews</div>
            </div>
          </div>
        </div>

        {/* RIGHT — image with floating booking card */}
        <div className="relative bg-gray-100 min-h-[50vh] lg:min-h-0">
          {/* Full-bleed dental image */}
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&h=1100&fit=crop&q=85"
            alt="Modern dental practice"
            className="w-full h-full object-cover"
            loading="eager"
          />

          {/* Dark gradient at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

          {/* Floating booking form card */}
          <div id="book" className="absolute bottom-6 right-6 left-6 lg:left-auto lg:w-72 bg-white shadow-float-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-6 bg-crimson-700" />
              <div>
                <h2 className="font-fredoka font-bold text-ink text-base">Request Appointment</h2>
                <p className="text-gray-400 text-xs">We'll confirm within 2 hours</p>
              </div>
            </div>

            {sent ? (
              <div className="text-center py-4">
                <CheckCircle size={36} className="text-green-500 mx-auto mb-2" />
                <p className="font-semibold text-sm text-ink">Request Sent!</p>
                <p className="text-gray-400 text-xs mt-1">We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name *</label>
                  <input type="text" required placeholder="Your name"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="field w-full" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone *</label>
                  <input type="tel" required placeholder="(936) XXX-XXXX"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="field w-full" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Service</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                    className="field w-full cursor-pointer">
                    <option value="">Select service...</option>
                    {['Dental Implants', 'Teeth Whitening', 'Dental Cleaning', 'Sedation Dentistry', 'Cosmetic Dentistry', "Children's Dentistry", 'Emergency', 'Other'].map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Preferred Date</label>
                  <input type="date" min={new Date().toISOString().split('T')[0]}
                    value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                    className="field w-full" />
                </div>
                <button type="submit"
                  className="w-full bg-crimson-700 text-white font-bold text-sm py-3.5 flex items-center justify-center gap-2
                             hover:bg-crimson-800 transition-colors shadow-[3px_3px_0px_#f59e0b]">
                  <Calendar size={15} /> Request Appointment
                </button>
                <p className="text-gray-400 text-[10px] text-center leading-tight">
                  By submitting, you agree to our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
                  No PHI is stored or transmitted.
                </p>
              </form>
            )}
          </div>

          {/* Floating specialty tags */}
          <div className="absolute top-6 left-6 flex flex-col gap-2 hidden lg:flex">
            {['Dental Implants', 'Cosmetic', 'Sedation', 'Family Care'].map((tag, i) => (
              <div key={tag} className="bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-ink
                                       shadow-sm animate-fade-up"
                   style={{ animationDelay: `${i * 100}ms` }}>
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MARQUEE STRIP ── */}
      <div className="bg-crimson-700 py-4 overflow-hidden border-y-4 border-gold-500">
        <div className="flex whitespace-nowrap marquee-track">
          {[...Array(2)].map((_, rep) => (
            <div key={rep} className="flex items-center gap-0 shrink-0">
              {['✦ Dental Implants', '✦ Teeth Whitening', '✦ Sedation Dentistry', '✦ Family Care', '✦ Cosmetic Dentistry', '✦ Children\'s Dentistry', '✦ Diagnostic Imaging', '✦ Emergency Care', '✦ Huntsville, TX'].map(item => (
                <span key={item} className="text-white font-bold text-sm uppercase tracking-widest px-10">{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Star, CheckCircle2, Sparkles, Calendar } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Hero() {
  const [form, setForm]   = useState({ name:'', phone:'', service:'', date:'' });
  const [sent, setSent]   = useState(false);
  const { ref, inView }   = useInView({ triggerOnce: true, threshold: 0.05 });
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <section className="bg-texture overflow-hidden relative" ref={ref} id="main-content">

      {/* ── Floating tooth decorations ── */}
      <div className="absolute top-20 right-10 opacity-5 pointer-events-none select-none" aria-hidden="true">
        <svg viewBox="0 0 120 140" className="w-32 h-36 fill-red tooth-deco" style={{animationDelay:'0s'}}>
          <path d="M60 10C40 10 24 24 24 46c0 14 5 26 13 33L44 108h8l4-20c3 5 8 8 16 8s13-3 16-8l4 20h8L107 79c8-7 13-19 13-33C120 24 80 10 60 10z"/>
        </svg>
      </div>
      <div className="absolute bottom-32 left-6 opacity-5 pointer-events-none select-none" aria-hidden="true">
        <svg viewBox="0 0 120 140" className="w-20 h-24 fill-gold tooth-deco" style={{animationDelay:'2s', animationDuration:'8s'}}>
          <path d="M60 10C40 10 24 24 24 46c0 14 5 26 13 33L44 108h8l4-20c3 5 8 8 16 8s13-3 16-8l4 20h8L107 79c8-7 13-19 13-33C120 24 80 10 60 10z"/>
        </svg>
      </div>

      <div className="wrap pt-12 pb-0">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 xl:gap-16 items-start">

          {/* ── LEFT: Main content ── */}
          <div className={`pt-8 pb-16 ${inView?'animate-slide-up':'opacity-0'}`}>

            {/* Top tags */}
            <div className="flex flex-wrap gap-2 mb-7">
              <span className="tag-red"><Star size={11} className="fill-red"/> 5-Star Rated</span>
              <span className="tag-gold"><Sparkles size={11}/> Huntsville, TX</span>
              <span className="tag-cream">🤠 Family Practice</span>
            </div>

            {/* Giant headline — mixed colors */}
            <h1 className="display-hero text-ink mb-6">
              <span className="block">Your Smile</span>
              <span className="block text-red-gold">is Our</span>
              <span className="block relative inline-block">
                Priority.
                {/* Underline squiggle */}
                <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 400 18" fill="none" aria-hidden="true">
                  <path d="M2 10 Q100 2 200 10 Q300 18 398 10" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none"/>
                </svg>
              </span>
            </h1>

            <p className="body-lg max-w-lg mb-8 mt-6">
              Quality dentistry in a caring, comfortable environment for every member of your family — from toddlers to grandparents.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-2.5 mb-9">
              {[
                'Dental Implants',
                'Cosmetic Dentistry',
                'Sedation Available',
                'All Ages Welcome',
                'Diagnostic Imaging',
                'Same-Day Emergency',
              ].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm font-semibold text-ink/80">
                  <CheckCircle2 size={15} className="text-red flex-shrink-0"/>
                  {f}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link to="/contact#book" className="btn-red text-sm">
                <Calendar size={15}/> Book Appointment <ArrowRight size={14}/>
              </Link>
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-cream text-sm">
                <Phone size={14}/> {practice.contact.phone}
              </a>
            </div>

            {/* Google rating strip */}
            <div className="flex items-center gap-4 mt-10 pt-8 border-t border-sand/50">
              <div className="flex -space-x-2">
                {['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
                ].map((src, i) => (
                  <img key={i} src={src} alt="Happy patient"
                    className="w-9 h-9 rounded-full border-2 border-cream object-cover" loading="lazy"/>
                ))}
                <div className="w-9 h-9 rounded-full border-2 border-cream bg-red-light flex items-center justify-center text-xs font-bold text-red">
                  +{practice.google.reviews}
                </div>
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_,i) => <Star key={i} size={13} className="fill-gold-mid text-gold-mid"/>)}
                </div>
                <p className="text-xs font-semibold text-ink/60">
                  {practice.google.rating} · {practice.google.reviews}+ Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Image collage + booking form ── */}
          <div className={`relative ${inView?'animate-slide-left delay-200':'opacity-0'}`}>

            {/* Main hero image — no dark overlay, natural photo */}
            <div className="relative rounded-4xl overflow-hidden shadow-lift-lg ml-0 lg:ml-4">
              <img
                src="https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=720&h=820&fit=crop&q=85"
                alt="Family Dentistry of Huntsville team"
                className="w-full h-[480px] sm:h-[560px] object-cover"
                loading="eager"
              />

              {/* Top-right badge floating on photo */}
              <div className="absolute top-5 right-5 bg-white rounded-2xl px-4 py-3 shadow-lift flex items-center gap-2.5">
                <div className="w-8 h-8 bg-gold-light rounded-xl flex items-center justify-center">
                  <Sparkles size={16} className="text-gold"/>
                </div>
                <div>
                  <div className="text-xs font-bold text-ink leading-tight">State-of-the-Art</div>
                  <div className="text-xs text-ink/50">Huntsville, TX</div>
                </div>
              </div>

              {/* Bottom-left badge */}
              <div className="absolute bottom-5 left-5 bg-red text-white rounded-2xl px-4 py-3 shadow-warm">
                <div className="text-xs font-bold tracking-widest uppercase mb-0.5 text-red-light">Now Open</div>
                <div className="text-sm font-extrabold">New Patients Welcome</div>
              </div>
            </div>

            {/* Booking form card — floating below/beside */}
            <div className="relative mt-4 bg-white rounded-4xl shadow-lift-lg p-7 border border-sand/30" id="book">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-red-light rounded-2xl flex items-center justify-center">
                  <Calendar size={18} className="text-red"/>
                </div>
                <div>
                  <h2 className="font-extrabold text-ink text-base leading-tight">Request Appointment</h2>
                  <p className="text-ink/50 text-xs">We confirm within 2 hours</p>
                </div>
              </div>

              {sent ? (
                <div className="text-center py-6">
                  <div className="text-5xl mb-3">🎉</div>
                  <h3 className="font-extrabold text-ink text-lg mb-1">Request Sent!</h3>
                  <p className="text-ink/50 text-sm">We'll be in touch very soon.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-3" aria-label="Appointment booking">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-ink/60 mb-1.5 uppercase tracking-wider">Name *</label>
                      <input type="text" required placeholder="Your name"
                        value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                        className="field py-3"/>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-ink/60 mb-1.5 uppercase tracking-wider">Phone *</label>
                      <input type="tel" required placeholder="(936) XXX-XXXX"
                        value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                        className="field py-3"/>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/60 mb-1.5 uppercase tracking-wider">Service</label>
                    <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}
                      className="field py-3 cursor-pointer">
                      <option value="">Select a service...</option>
                      {['Dental Implants','Teeth Whitening','Dental Cleaning','Sedation Dentistry','Cosmetic Dentistry',"Children's Dentistry",'Emergency','Other'].map(s=>(
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/60 mb-1.5 uppercase tracking-wider">Preferred Date</label>
                    <input type="date" min={new Date().toISOString().split('T')[0]}
                      value={form.date} onChange={e=>setForm({...form,date:e.target.value})}
                      className="field py-3"/>
                  </div>
                  <button type="submit" className="btn-red w-full text-sm py-4 mt-1">
                    Request Appointment <ArrowRight size={15}/>
                  </button>
                  <p className="text-center text-ink/30 text-xs">
                    By submitting you agree to our{' '}
                    <Link to="/privacy-policy" className="underline hover:text-red transition-colors">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Ticker tape strip ── */}
      <div className="bg-red py-3 mt-8 overflow-hidden border-y-4 border-gold">
        <div className="flex whitespace-nowrap ticker">
          {[...Array(2)].map((_,rep) => (
            <span key={rep} className="flex items-center shrink-0">
              {['✦ Dental Implants','✦ Teeth Whitening','✦ Family Dentistry','✦ Sedation Dentistry','✦ Cosmetic Dentistry','✦ Children\'s Dentistry','✦ Emergency Care','✦ Huntsville, TX 🤠','✦ All Ages Welcome','✦ 5-Star Rated'].map(item=>(
                <span key={item} className="text-white font-bold text-sm uppercase tracking-widest px-10">{item}</span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Phone, MessageSquare, Calendar, CheckCircle2 } from 'lucide-react';
import { practice } from '../../data/practice';

export default function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section relative overflow-hidden" ref={ref}
      style={{background:'linear-gradient(145deg, #c0111f 0%, #8b0000 100%)'}}>

      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{backgroundImage:'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize:'30px 30px'}}
        aria-hidden="true"/>

      {/* Floating tooth SVG */}
      <div className="absolute right-10 top-10 opacity-10 pointer-events-none select-none" aria-hidden="true">
        <svg viewBox="0 0 120 140" className="w-32 h-36 fill-white tooth-deco">
          <path d="M60 10C40 10 24 24 24 46c0 14 5 26 13 33L44 108h8l4-20c3 5 8 8 16 8s13-3 16-8l4 20h8L107 79c8-7 13-19 13-33C120 24 80 10 60 10z"/>
        </svg>
      </div>

      {/* Wavy top */}
      <div className="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,30 C200,0 400,60 600,30 C800,0 1000,60 1200,30 L1200,0 L0,0 Z" fill="#fffdf5"/>
        </svg>
      </div>

      <div className="wrap relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div className={inView?'animate-slide-right':'opacity-0'}>
            <span className="tag-gold mb-4">Ready to Get Started?</span>
            <h2 className="display-lg text-white mt-2 mb-5">
              Your Best Smile<br/>Starts with One Call.
            </h2>
            <div className="flex justify-start mb-6">
              <svg viewBox="0 0 200 12" className="w-40" aria-hidden="true">
                <path d="M0 6 Q50 0 100 6 Q150 12 200 6" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <p className="text-white/60 text-base leading-relaxed mb-8 max-w-md">
              Whether it's your first visit or you're returning for a smile makeover — we're ready to care for your whole family.
            </p>

            {/* Three steps */}
            <div className="space-y-5 mb-8">
              {[
                { n:'1', t:'Book Online or Call',    d:'Pick your preferred service and a time that works.' },
                { n:'2', t:'Complete New Patient Form', d:'A quick digital form sent to you beforehand.' },
                { n:'3', t:'Your Appointment',       d:'Arrive, relax — we handle everything from here.' },
              ].map(s => (
                <div key={s.n} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center
                                  font-extrabold text-white text-sm flex-shrink-0 shadow-gold">
                    {s.n}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{s.t}</div>
                    <div className="text-white/50 text-xs mt-0.5">{s.d}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reassurance points */}
            <div className="flex flex-wrap gap-4">
              {['Insurance Accepted','New Patients Welcome','All Ages','Huntsville, TX'].map(p => (
                <div key={p} className="flex items-center gap-1.5 text-white/60 text-sm">
                  <CheckCircle2 size={14} className="text-gold-mid"/> {p}
                </div>
              ))}
            </div>
          </div>

          {/* Right — CTA box */}
          <div className={`bg-cream rounded-4xl p-8 shadow-lift-lg ${inView?'animate-slide-left delay-200':'opacity-0'}`}>
            <div className="w-12 h-1.5 bg-red rounded-full mb-5"/>
            <h3 className="font-extrabold text-ink text-2xl mb-1">Book Your Visit</h3>
            <p className="text-ink/50 text-sm mb-7">New & existing patients welcome.</p>

            <div className="space-y-3">
              <Link to="/contact#book"
                className="w-full flex items-center justify-between bg-red text-white font-bold px-6 py-4 rounded-pill
                           hover:bg-red-dark transition-colors shadow-warm-lg group">
                <span className="flex items-center gap-3"><Calendar size={18}/> Book Online</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
              </Link>

              <a href={`tel:${practice.contact.phoneRaw}`}
                className="w-full flex items-center justify-between border-2 border-ink text-ink font-bold px-6 py-4 rounded-pill
                           hover:bg-ink hover:text-cream transition-colors group">
                <span className="flex items-center gap-3"><Phone size={18}/> Call {practice.contact.phone}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
              </a>

              <a href={`sms:${practice.contact.sms}`}
                className="w-full flex items-center justify-between border-2 border-gold text-gold font-bold px-6 py-4 rounded-pill
                           hover:bg-gold hover:text-white transition-colors group">
                <span className="flex items-center gap-3"><MessageSquare size={18}/> Send a Text Message</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-sand/50 text-xs text-ink/40 text-center">
              Insurance accepted · CareCredit available · All ages · Huntsville, TX
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

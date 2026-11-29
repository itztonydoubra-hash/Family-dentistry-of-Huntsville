import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Phone, MessageSquare, Calendar } from 'lucide-react';
import { practice } from '../../data/practice';

export default function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative overflow-hidden" ref={ref}>
      {/* ── FULL-BLEED IMAGE BEHIND ── */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1920&h=600&fit=crop&q=85"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/92" />
      </div>

      <div className="relative z-10 wrap py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className={inView ? 'animate-slide-right' : 'opacity-0'}>
            <span className="sans-label text-gold-400 mb-4 block">Start Your Journey</span>
            <h2 className="font-fredoka text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Your Best Smile<br />
              <span className="italic text-gold-400">Starts Today.</span>
            </h2>
            <div className="w-12 h-1 bg-gold-500 mb-6" />
            <p className="text-white/50 text-base leading-relaxed mb-8 max-w-md">
              Whether it's your first visit or your fifth year with us, we're committed to giving you exceptional dental care every single time.
            </p>

            {/* 3 steps */}
            <div className="space-y-4">
              {[
                { n: '01', t: 'Book Online or Call', d: 'Choose your preferred service and pick a time that works for you.' },
                { n: '02', t: 'Complete New Patient Form', d: 'We\'ll send a quick digital form before your visit — takes 5 minutes.' },
                { n: '03', t: 'Your First Appointment', d: 'Arrive, relax and let our team take care of everything else.' },
              ].map(step => (
                <div key={step.n} className="flex gap-5 items-start">
                  <div className="font-fredoka text-3xl font-bold text-gold-500/30 leading-none w-10 shrink-0">{step.n}</div>
                  <div>
                    <div className="text-white font-semibold text-sm">{step.t}</div>
                    <div className="text-white/40 text-xs mt-0.5">{step.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — CTA box */}
          <div className={`bg-cream p-8 sm:p-10 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="w-12 h-1 bg-crimson-700 mb-5" />
            <h3 className="font-fredoka text-3xl text-ink mb-2">Book Your Visit</h3>
            <p className="text-gray-500 text-sm mb-7">New patients welcome. All ages. All services.</p>

            <div className="space-y-3">
              <Link to="/contact#book"
                className="w-full flex items-center justify-between bg-crimson-700 text-white font-bold px-6 py-4
                           hover:bg-crimson-800 transition-colors shadow-[4px_4px_0px_#f59e0b] group">
                <span className="flex items-center gap-3"><Calendar size={18} /> Book Appointment Online</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <a href={`tel:${practice.contact.phoneRaw}`}
                className="w-full flex items-center justify-between border-2 border-ink text-ink font-bold px-6 py-4
                           hover:bg-ink hover:text-white transition-colors group">
                <span className="flex items-center gap-3"><Phone size={18} /> Call {practice.contact.phone}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a href={`sms:${practice.contact.sms}`}
                className="w-full flex items-center justify-between border-2 border-gold-500 text-gold-700 font-bold px-6 py-4
                           hover:bg-gold-500 hover:text-white transition-colors group">
                <span className="flex items-center gap-3"><MessageSquare size={18} /> Send a Text Message</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-200 text-xs text-gray-400 leading-relaxed">
              Insurance accepted · CareCredit available · All ages welcome · Huntsville, TX
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

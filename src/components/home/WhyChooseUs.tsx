import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const reasons = [
  {
    icon: '🔬',
    title: 'State-of-the-Art Technology',
    desc: 'Digital X-rays, 3D cone beam imaging, and intraoral cameras for precise diagnosis and comfortable treatment.',
  },
  {
    icon: '🛋️',
    title: 'Comfortable Environment',
    desc: 'Our welcoming, modern office is designed to put you at ease from the moment you arrive.',
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'All Ages Welcome',
    desc: 'From your child\'s first tooth to senior care — we provide comprehensive dentistry for every stage of life.',
  },
  {
    icon: '🎯',
    title: 'Personalized Care',
    desc: 'Every treatment plan is tailored specifically to your needs, goals, and unique oral health situation.',
  },
  {
    icon: '💳',
    title: 'Flexible Financing',
    desc: 'We accept most insurance plans and offer CareCredit financing so cost is never a barrier to your best smile.',
  },
  {
    icon: '🏆',
    title: 'Experienced Team',
    desc: 'Our licensed, highly trained dental professionals bring skill, compassion, and genuine care to every visit.',
  },
];

export function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white" aria-labelledby="why-heading" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Reasons */}
          <div>
            <div className={`transition-all duration-700 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
              <div className="pill bg-crimson-100 text-crimson-700 mb-5">Why Choose Us</div>
              <h2 id="why-heading" className="display-md text-charcoal mb-4">
                Why Huntsville Families Choose Us
              </h2>
              <div className="divider-gold mb-8" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reasons.map((r, i) => (
                <div
                  key={r.title}
                  className={`flex gap-4 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-crimson-50 flex items-center justify-center text-2xl flex-shrink-0">
                    {r.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal text-sm mb-1">{r.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-8 transition-all duration-700 delay-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
              <Link to="/contact" className="btn-crimson">
                Book Your Appointment
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </Link>
            </div>
          </div>

          {/* Right: Image + badge + snippet */}
          <div className={`relative transition-all duration-700 delay-300 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            <div className="rounded-3xl overflow-hidden shadow-card-lg">
              <img
                src="https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&h=700&fit=crop&q=85"
                alt="Modern dental office at Family Dentistry of Huntsville"
                className="w-full h-[480px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-crimson-700 text-white rounded-2xl p-4 shadow-crimson-lg animate-float">
              <div className="text-3xl font-extrabold">5.0</div>
              <div className="text-xs text-white/80 font-medium">Google Rating</div>
              <div className="flex gap-0.5 mt-1">
                {'★★★★★'.split('').map((s, i) => <span key={i} className="text-gold-400 text-xs">{s}</span>)}
              </div>
            </div>
            {/* Testimonial snippet */}
            <div className="absolute -bottom-4 -left-4 glass-warm rounded-2xl p-5 max-w-[240px] shadow-card-lg">
              <div className="flex gap-0.5 mb-2">
                {'★★★★★'.split('').map((s, i) => <span key={i} className="text-gold-500 text-xs">{s}</span>)}
              </div>
              <p className="text-charcoal text-xs italic leading-relaxed">
                "Best dental experience we've ever had as a family!"
              </p>
              <p className="text-gray-400 text-xs mt-1.5">[Patient placeholder]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

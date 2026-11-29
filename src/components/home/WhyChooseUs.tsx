import { useInView } from 'react-intersection-observer';
import { Monitor, Heart, Users, Fingerprint, CreditCard, Award } from 'lucide-react';

const reasons = [
  { icon: Monitor,     title: 'State-of-the-Art Technology',  body: 'Digital X-rays, 3D imaging and the latest dental equipment for precise diagnosis and superior results.', n: '01' },
  { icon: Heart,       title: 'Comfortable Environment',       body: 'Every detail of our office is designed to put you at ease — from the moment you walk in the door.', n: '02' },
  { icon: Users,       title: 'All Ages Welcome',              body: 'From your child\'s first visit to grandparent\'s dental care — we treat the whole family under one roof.', n: '03' },
  { icon: Fingerprint, title: 'Personalized Treatment Plans',  body: 'No cookie-cutter care here. Every treatment plan is tailored to your unique needs and goals.', n: '04' },
  { icon: CreditCard,  title: 'Flexible Financing Options',    body: 'We accept most insurance plans and offer CareCredit financing to make quality care affordable.', n: '05' },
  { icon: Award,       title: 'Experienced, Caring Team',      body: 'Years of experience, continuous education and genuine passion for patient outcomes drive everything we do.', n: '06' },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section overflow-hidden" ref={ref}
      style={{ background: 'linear-gradient(to bottom right, #fff9f0 0%, #fdfcf8 100%)' }}>
      <div className="wrap">

        {/* ── HEADER ── */}
        <div className={`mb-16 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="sans-label text-crimson-700 mb-3 block">Why Choose Us</span>
          <h2 className="font-fredoka text-4xl sm:text-5xl lg:text-6xl text-ink">
            More Than Just<br />
            <span className="italic text-crimson-700">a Dentist.</span>
          </h2>
          <div className="accent-line mt-5" />
        </div>

        {/* ── GRID with big image ── */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 items-start">

          {/* Left — reasons list editorial style */}
          <div className="space-y-0">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={r.title}
                  className={`flex gap-6 py-7 border-b border-gray-100 group hover:bg-crimson-50 hover:px-5 transition-all duration-300 cursor-default ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="shrink-0 pt-1">
                    <div className="w-10 h-10 bg-crimson-700 flex items-center justify-center group-hover:bg-crimson-800 transition-colors">
                      <Icon size={18} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-fredoka font-bold text-ink text-base">{r.title}</span>
                      <span className="text-crimson-700/20 text-xs font-bold">{r.n}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{r.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right — stacked images */}
          <div className={`relative lg:sticky lg:top-28 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=600&h=700&fit=crop&q=85"
                alt="Our dental team"
                className="w-full h-80 sm:h-[480px] object-cover shadow-float"
                loading="lazy"
              />
              {/* Overlay text */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink to-transparent p-6">
                <p className="font-fredoka text-white text-xl italic">"We treat every patient like our own family."</p>
                <p className="text-white/50 text-xs mt-2">— Family Dentistry of Huntsville Team</p>
              </div>
              {/* Top right accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-fredoka font-bold text-white text-2xl leading-none">TX</div>
                  <div className="text-white/80 text-[9px] font-bold tracking-wider uppercase mt-1">Licensed</div>
                </div>
              </div>
            </div>

            {/* Below image — office tag */}
            <div className="bg-ink text-white p-5 flex items-center gap-4">
              <div className="font-fredoka text-3xl font-bold text-gold-400">★★★★★</div>
              <div>
                <p className="font-bold text-sm">Huntsville's Top-Rated Dental Office</p>
                <p className="text-white/40 text-xs">Google Reviews · Huntsville, TX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

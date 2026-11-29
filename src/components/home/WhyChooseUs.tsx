import { useInView } from 'react-intersection-observer';
import { Monitor, Heart, Users, Fingerprint, CreditCard, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const reasons = [
  { icon: Monitor,     title:'State-of-the-Art Tech',    body:'Digital X-rays, 3D imaging, intraoral cameras — the latest tools for precise, effective care.',   n:'01', accent:'bg-red-light text-red'    },
  { icon: Heart,       title:'Comfortable Environment',  body:'Every detail of our Huntsville office is designed to put you at ease from the moment you arrive.',   n:'02', accent:'bg-gold-light text-gold'  },
  { icon: Users,       title:'All Ages Welcome',         body:'Family dentistry means exactly that — we care for everyone from your baby\'s first tooth to grandma.', n:'03', accent:'bg-cream-dark text-ink'   },
  { icon: Fingerprint, title:'Personalized Plans',       body:'We build your treatment plan around your goals, timeline and budget — not a one-size-fits-all approach.', n:'04', accent:'bg-red-light text-red'    },
  { icon: CreditCard,  title:'Flexible Financing',       body:'Most insurance accepted, plus CareCredit and other options. Quality dental care shouldn\'t be out of reach.', n:'05', accent:'bg-gold-light text-gold'  },
  { icon: Award,       title:'Experienced & Caring',     body:'Years of clinical excellence, continuous education and a genuine passion for each patient\'s outcomes.',    n:'06', accent:'bg-cream-dark text-ink'   },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section bg-warm-gradient relative overflow-hidden" ref={ref}>
      {/* Wavy top */}
      <div className="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,0 L0,0 Z" fill="#1a1008"/>
        </svg>
      </div>

      <div className="wrap">
        {/* Header */}
        <div className={`mb-14 ${inView?'animate-slide-up':'opacity-0'}`}>
          <span className="tag-red mb-3">Why Choose Us</span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-2">
            <h2 className="display-lg text-ink">
              Six Reasons Families<br/>
              <span className="text-red-gold">Choose Us Every Time.</span>
            </h2>
            <Link to="/about" className="btn-outline inline-flex shrink-0 self-start sm:self-auto">
              Learn More <ArrowRight size={14}/>
            </Link>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-6 items-start">

          {/* Left — reasons */}
          <div className="space-y-3">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={r.title}
                  className={`card p-5 flex gap-4 items-start hover-lift ${inView?'animate-slide-right':'opacity-0'}`}
                  style={{animationDelay:`${i*70}ms`}}>
                  <div className={`w-10 h-10 ${r.accent} rounded-2xl flex items-center justify-center shrink-0`}>
                    <Icon size={18}/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-extrabold text-ink text-sm">{r.title}</h3>
                      <span className="text-xs text-sand-dark font-bold ml-auto">{r.n}</span>
                    </div>
                    <p className="text-ink/55 text-xs leading-relaxed">{r.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right — image + testimonial */}
          <div className={`space-y-5 ${inView?'animate-slide-left delay-200':'opacity-0'}`}>
            <div className="relative rounded-4xl overflow-hidden shadow-lift-lg">
              <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=640&h=480&fit=crop&q=85"
                alt="Our welcoming dental office in Huntsville TX"
                className="w-full h-72 sm:h-80 object-cover" loading="lazy"/>
              <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(26,16,8,0.6) 0%, transparent 60%)'}}/>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-extrabold text-white text-lg leading-tight">
                  "We treat every patient like our own family."
                </p>
                <p className="text-white/55 text-xs mt-1">— The FDH Team, Huntsville, TX</p>
              </div>
              {/* Floating badge */}
              <div className="absolute top-5 right-5 bg-gold-gradient text-white rounded-2xl px-4 py-2 shadow-gold">
                <div className="font-extrabold text-sm">★★★★★</div>
                <div className="text-xs opacity-80">5-Star Care</div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { n:'100%', l:'Patient Satisfaction' },
                { n:'5.0',  l:'Google Rating'        },
                { n:'TX',   l:'State Licensed'        },
              ].map(s => (
                <div key={s.l} className="card-warm p-4 text-center hover-lift">
                  <div className="font-extrabold text-red text-2xl">{s.n}</div>
                  <div className="text-ink/50 text-xs mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

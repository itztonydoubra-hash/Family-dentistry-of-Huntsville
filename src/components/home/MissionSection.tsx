import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Heart, Users, Award, Stethoscope, Smile, Shield } from 'lucide-react';
import { practice } from '../../data/practice';

const values = [
  { icon: Heart,       color:'bg-red-light text-red',    title:'Family-Centered',     body:'Every patient treated like family.' },
  { icon: Award,       color:'bg-gold-light text-gold',  title:'Clinical Excellence',  body:'Latest tech, best outcomes.'       },
  { icon: Smile,       color:'bg-cream-dark text-ink',   title:'Comfort First',        body:'Relaxed, stress-free visits.'       },
  { icon: Users,       color:'bg-red-light text-red',    title:'For All Ages',         body:'Toddlers to grandparents.'          },
  { icon: Stethoscope, color:'bg-gold-light text-gold',  title:'Personalized Care',    body:'Treatment plans built for you.'     },
  { icon: Shield,      color:'bg-cream-dark text-ink',   title:'Community Roots',      body:'Proudly serving Huntsville, TX.'    },
];

export default function MissionSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="section bg-warm-gradient relative overflow-hidden" ref={ref}>
      {/* Wavy top */}
      <div className="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,0 L0,0 Z" fill="#fffdf5"/>
        </svg>
      </div>

      <div className="wrap">
        {/* ── SECTION HEADER ── */}
        <div className={`text-center mb-16 max-w-3xl mx-auto ${inView?'animate-slide-up':'opacity-0'}`}>
          <span className="tag-red mb-4">Our Mission</span>
          <h2 className="display-lg text-ink mb-4">
            Dentistry That Truly{' '}
            <span className="text-red-gold">Cares for You.</span>
          </h2>
          <div className="flex justify-center mb-5">
            <svg viewBox="0 0 200 12" className="w-40" aria-hidden="true">
              <path d="M0 6 Q50 0 100 6 Q150 12 200 6" stroke="#d97706" strokeWidth="3" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
        </div>

        {/* ── MISSION SPLIT ── */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Images — asymmetric stacked */}
          <div className={`relative ${inView?'animate-slide-right':'opacity-0'}`}>
            <div className="relative">
              {/* Main image */}
              <div className="rounded-4xl overflow-hidden shadow-lift-lg">
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=680&h=520&fit=crop&q=85"
                  alt="Our caring dental team" className="w-full h-72 sm:h-96 object-cover" loading="lazy"/>
              </div>
              {/* Floating small image bottom-right */}
              <div className="absolute -bottom-6 -right-4 w-36 sm:w-44 rounded-3xl overflow-hidden
                              shadow-lift-lg border-4 border-cream">
                <img src="https://images.unsplash.com/photo-1619897583490-af8e28eed3b8?w=250&h=200&fit=crop&q=85"
                  alt="Happy young patient" className="w-full h-28 sm:h-32 object-cover" loading="lazy"/>
              </div>
              {/* Years badge */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gold-gradient rounded-full
                              flex flex-col items-center justify-center shadow-gold-lg text-white text-center">
                <div className="font-extrabold text-xl leading-none">TX</div>
                <div className="text-[9px] font-bold tracking-widest uppercase leading-tight">Licensed</div>
              </div>
            </div>
          </div>

          {/* Mission text */}
          <div className={inView?'animate-slide-left':'opacity-0'}>
            <span className="tag-gold mb-4">About Our Practice</span>
            <h3 className="display-md text-ink mb-5">
              More Than Just a Dentist — We're Your Neighbors.
            </h3>
            <p className="body-lg leading-relaxed mb-6">
              {practice.mission}
            </p>
            <Link to="/about" className="btn-outline inline-flex">
              Our Full Story <ArrowRight size={15}/>
            </Link>
          </div>
        </div>

        {/* ── VALUES GRID ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={v.title}
                className={`card-warm p-6 hover-lift ${inView?'animate-scale-in':'opacity-0'}`}
                style={{animationDelay:`${i*70}ms`}}>
                <div className={`w-11 h-11 ${v.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon size={20}/>
                </div>
                <h4 className="font-extrabold text-ink text-sm mb-1">{v.title}</h4>
                <p className="text-ink/50 text-xs leading-relaxed">{v.body}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wavy bottom */}
      <div className="wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,30 C200,0 400,60 600,30 C800,0 1000,60 1200,30 L1200,60 L0,60 Z" fill="#fffdf5"/>
        </svg>
      </div>
    </section>
  );
}

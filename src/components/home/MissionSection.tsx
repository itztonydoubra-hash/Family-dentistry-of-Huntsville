import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

export default function MissionSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="bg-cream section" ref={ref}>
      <div className="wrap">

        {/* ── EDITORIAL SPLIT ── */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">

          {/* Left — image collage */}
          <div className={`relative ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            {/* Main large image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&h=500&fit=crop&q=85"
                alt="Our dental practice"
                className="w-full h-72 sm:h-96 object-cover shadow-float"
                loading="lazy"
              />
              {/* Red border accent */}
              <div className="absolute -bottom-3 -left-3 w-full h-full border-4 border-crimson-700 -z-10" />
            </div>

            {/* Small floating image */}
            <div className="absolute -bottom-10 -right-4 w-40 h-40 bg-gold-100 p-2 shadow-float polaroid hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1619897583490-af8e28eed3b8?w=200&h=200&fit=crop&q=85"
                alt="Happy patient"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Stat badge */}
            <div className="absolute -top-5 -right-5 bg-crimson-700 text-white p-5 shadow-editorial hidden sm:block">
              <div className="font-fredoka text-4xl font-bold leading-none">★</div>
              <div className="font-bold text-xs mt-1 tracking-widest uppercase">5-Star</div>
              <div className="text-crimson-200 text-[10px]">Care</div>
            </div>
          </div>

          {/* Right — mission text */}
          <div className={inView ? 'animate-slide-left' : 'opacity-0'}>
            <span className="sans-label text-crimson-700 mb-4 block">Our Mission</span>
            <h2 className="font-fredoka text-4xl sm:text-5xl text-ink leading-tight mb-6">
              Dentistry That Feels<br />
              <span className="italic text-crimson-700">Like Family.</span>
            </h2>
            <div className="accent-line mb-6" />
            <p className="body-lg leading-relaxed mb-6">
              {practice.mission}
            </p>
            <Link to="/about" className="btn-outline inline-flex">
              Learn About Us <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* ── VALUES GRID — editorial numbered style ── */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <span className="accent-line" />
            <span className="sans-label text-crimson-700">Our Values</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {practice.values.map((val, i) => (
              <div key={val.title} className="bg-cream p-7 hover:bg-white transition-colors group">
                <div className="font-fredoka text-6xl text-crimson-700/10 font-bold leading-none mb-3 group-hover:text-crimson-700/20 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-fredoka font-bold text-ink text-lg mb-2">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

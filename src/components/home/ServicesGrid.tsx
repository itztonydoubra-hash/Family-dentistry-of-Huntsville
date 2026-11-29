import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { services } from '../../data/services';

const featured = services.filter(s => s.popular);

export default function ServicesGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="bg-ink section" ref={ref}>
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className={inView ? 'animate-slide-right' : 'opacity-0'}>
            <span className="sans-label text-gold-400 mb-3 block">What We Do</span>
            <h2 className="font-fredoka text-white text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Services Designed<br />
              <span className="italic text-gold-400">Around You.</span>
            </h2>
          </div>
          <div className={`flex-shrink-0 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <p className="text-white/50 text-sm max-w-xs mb-4">
              Comprehensive dental care for every member of your family — all under one roof.
            </p>
            <Link to="/services" className="btn-secondary inline-flex text-sm">
              All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

          {/* Large featured card */}
          <Link to={`/services/${featured[0]?.id}`}
            className={`col-span-2 row-span-2 relative overflow-hidden group min-h-[380px] ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
            <img src={featured[0]?.img} alt={featured[0]?.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="text-gold-400 text-2xl mb-2 block">{featured[0]?.emoji}</span>
              <h3 className="font-fredoka text-white text-2xl sm:text-3xl mb-2">{featured[0]?.name}</h3>
              <p className="text-white/60 text-sm mb-4 line-clamp-2">{featured[0]?.summary}</p>
              <span className="inline-flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={12} />
              </span>
            </div>
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-crimson-700" />
          </Link>

          {/* Regular cards */}
          {featured.slice(1, 7).map((service, i) => (
            <Link key={service.id} to={`/services/${service.id}`}
              className={`relative overflow-hidden group bg-white/5 hover:bg-white/10 transition-colors p-6 flex flex-col justify-between min-h-[180px] border border-white/5 hover:border-white/20 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${(i + 1) * 60}ms` }}>
              <div>
                <span className="text-2xl mb-3 block">{service.emoji}</span>
                <h3 className="font-fredoka text-white text-base sm:text-lg leading-tight mb-2">{service.name}</h3>
                <p className="text-white/40 text-xs line-clamp-2">{service.tagline}</p>
              </div>
              <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mt-4 group-hover:gap-4 transition-all">
                View <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom counter row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 mt-3">
          {[
            { n: '8+', l: 'Dental Services' },
            { n: '5★', l: 'Google Rating'   },
            { n: '100%', l: 'Family Friendly' },
            { n: 'TX', l: 'Licensed Practice' },
          ].map(stat => (
            <div key={stat.l} className="bg-ink text-center py-6 px-4">
              <div className="font-fredoka text-3xl font-bold text-gold-400">{stat.n}</div>
              <div className="text-white/40 text-xs mt-1 uppercase tracking-wider">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

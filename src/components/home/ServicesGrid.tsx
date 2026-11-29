import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';

const featured = services.filter(s => s.popular);

export default function ServicesGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section bg-texture" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 ${inView?'animate-slide-up':'opacity-0'}`}>
          <div>
            <span className="tag-red mb-3">Our Services</span>
            <h2 className="display-lg text-ink mt-2">
              Everything Your<br/>
              <span className="text-red-gold">Family Needs.</span>
            </h2>
          </div>
          <Link to="/services" className="btn-cream inline-flex shrink-0 self-start sm:self-auto">
            All Services <ArrowRight size={14}/>
          </Link>
        </div>

        {/* ── MASONRY-STYLE GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Card 1 — large, spans 7 cols */}
          <Link to={`/services/${featured[0]?.id}`}
            className={`md:col-span-7 group relative overflow-hidden rounded-4xl min-h-[380px] hover-lift ${inView?'animate-slide-right':'opacity-0'}`}>
            <img src={featured[0]?.img} alt={featured[0]?.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
            {/* Gradient from bottom only */}
            <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(26,16,8,0.9) 0%, rgba(26,16,8,0.3) 50%, transparent 100%)'}}/>
            {/* NHS badge — top left */}
            <div className="absolute top-5 left-5 tag-gold">{featured[0]?.emoji} Popular</div>
            {/* Content — bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <h3 className="font-extrabold text-white text-2xl sm:text-3xl mb-2 leading-tight">{featured[0]?.name}</h3>
              <p className="text-white/60 text-sm mb-4 max-w-xs">{featured[0]?.tagline}</p>
              <span className="inline-flex items-center gap-2 bg-white text-ink text-xs font-bold px-4 py-2 rounded-pill
                               group-hover:bg-gold group-hover:text-white transition-all duration-300">
                Learn More <ArrowUpRight size={13}/>
              </span>
            </div>
          </Link>

          {/* Cards 2+3 — stack in 5 cols */}
          <div className={`md:col-span-5 flex flex-col gap-5 ${inView?'animate-slide-left delay-100':'opacity-0'}`}>
            {featured.slice(1,3).map((s) => (
              <Link key={s.id} to={`/services/${s.id}`}
                className="group relative overflow-hidden rounded-4xl flex-1 min-h-[180px] hover-lift">
                <img src={s.img} alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(26,16,8,0.85) 0%, transparent 60%)'}}/>
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                  <div>
                    <div className="text-xl mb-1">{s.emoji}</div>
                    <h3 className="font-extrabold text-white text-base leading-tight">{s.name}</h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center
                                   group-hover:bg-gold transition-all duration-300">
                    <ArrowUpRight size={15} className="text-white"/>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Cards 4–7 — 4 equal columns */}
          {featured.slice(3,7).map((s, i) => (
            <Link key={s.id} to={`/services/${s.id}`}
              className={`md:col-span-3 group card overflow-hidden hover-lift ${inView?'animate-scale-in':'opacity-0'}`}
              style={{animationDelay:`${(i+2)*70}ms`}}>
              <div className="relative h-36 overflow-hidden rounded-t-3xl">
                <img src={s.img} alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy"/>
                <div className="absolute top-3 right-3 w-9 h-9 bg-cream rounded-xl flex items-center justify-center text-lg
                                shadow-sm group-hover:scale-110 transition-transform">
                  {s.emoji}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-extrabold text-ink text-sm leading-tight mb-1
                                group-hover:text-red transition-colors">{s.name}</h3>
                <p className="text-ink/50 text-xs line-clamp-2">{s.tagline}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Stats ribbon */}
        <div className="mt-10 bg-red-gradient rounded-4xl px-8 py-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { n:'8+',    l:'Services Offered' },
            { n:'5.0★',  l:'Google Rating'    },
            { n:'100%',  l:'Family Friendly'   },
            { n:'TX',    l:'State Licensed'    },
          ].map(s => (
            <div key={s.l} className="text-center">
              <div className="font-extrabold text-white text-3xl">{s.n}</div>
              <div className="text-white/50 text-xs mt-1 uppercase tracking-wider">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

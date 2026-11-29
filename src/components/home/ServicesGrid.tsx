import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';

export function ServicesGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white bg-dot-warm" aria-labelledby="services-heading">
      <div className="wrap" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="pill bg-gold-100 text-gold-700 mb-4">Our Dental Services</div>
          <h2 id="services-heading" className="display-md text-charcoal mb-4">
            Comprehensive Care for Every Smile
          </h2>
          <div className="divider-gold mx-auto mb-4" />
          <p className="body-lg max-w-2xl mx-auto">
            From routine cleanings to dental implants and smile makeovers — we offer everything your family needs under one roof.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Link
              key={s.id}
              to={`/services/${s.id}`}
              className={`treatment-card card overflow-hidden group transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/70 via-crimson-700/20 to-transparent" />
                {s.popular && (
                  <div className="absolute top-3 right-3 bg-gold-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-gold">
                    Popular
                  </div>
                )}
                <div className="absolute bottom-3 left-3 text-2xl">{s.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-charcoal text-base mb-2 group-hover:text-crimson-700 transition-colors">
                  {s.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{s.summary}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    {s.duration}
                  </span>
                  <span className="text-crimson-700 text-xs font-bold group-hover:gap-2 flex items-center gap-1 transition-all">
                    Learn More
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <Link to="/services" className="btn-crimson">
            View All Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

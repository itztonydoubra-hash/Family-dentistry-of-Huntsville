import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { practice, testimonials } from '../../data/practice';

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < count ? 'text-gold-500' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [current, setCurrent] = useState(0);

  const featured = testimonials[current];

  return (
    <section className="section bg-gradient-warm relative overflow-hidden" aria-labelledby="testimonials-heading" ref={ref}>
      <div className="absolute inset-0 bg-dot-gold opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-crimson-700/20 blur-3xl pointer-events-none" />

      <div className="wrap relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/30 rounded-full px-5 py-2 mb-4">
            <span className="text-gold-400 text-lg">★</span>
            <span className="text-gold-300 font-bold text-sm">Google Rating: {practice.google.rating} / 5</span>
            <span className="text-gold-400 text-lg">★</span>
          </div>
          <h2 id="testimonials-heading" className="display-md text-white mb-3">What Our Patients Say</h2>
          <div className="divider-gold mx-auto" />
        </div>

        {/* Featured testimonial */}
        <div className={`max-w-3xl mx-auto mb-12 transition-all duration-700 delay-200 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="glass rounded-3xl p-8 text-center relative">
            <div className="text-5xl text-crimson-400/40 font-serif absolute top-6 left-8">"</div>
            <Stars count={featured.stars} />
            <blockquote className="text-white/90 text-lg italic leading-relaxed my-6 relative z-10">
              {featured.quote}
            </blockquote>
            <div className="text-gold-400 font-bold text-sm">{featured.name}</div>
            <div className="text-white/50 text-xs mt-1">{featured.location} · {featured.treatment}</div>

            {/* Nav */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-white/20 text-white/60 hover:bg-white/10 hover:text-white flex items-center justify-center transition-all"
                aria-label="Previous review"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all ${i === current ? 'w-6 h-2 bg-gold-500' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrent(c => (c + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-white/20 text-white/60 hover:bg-white/10 hover:text-white flex items-center justify-center transition-all"
                aria-label="Next review"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mini grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.id}
              className={`glass rounded-2xl p-5 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Stars count={t.stars} />
              <p className="text-white/70 text-sm italic leading-relaxed mt-3 mb-3 line-clamp-3">{t.quote}</p>
              <div className="text-gold-400 text-xs font-bold">{t.name}</div>
              <div className="text-white/40 text-xs">{t.treatment}</div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className={`mt-8 text-center transition-all duration-700 delay-400 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <p className="text-white/30 text-xs mb-5">
            ⚠️ All testimonials are placeholder examples. Genuine patient testimonials with written consent must be provided by the practice before publication.
          </p>
          <a href={practice.google.link} target="_blank" rel="noopener noreferrer" className="btn-gold !py-2.5 text-sm">
            ⭐ Leave a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
}

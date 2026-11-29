import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { testimonials, practice } from '../../data/practice';

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const prev = () => setIdx(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx(i => (i + 1) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section className="bg-cream section overflow-hidden" ref={ref}>
      <div className="wrap">

        {/* ── SPLIT LAYOUT ── */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-center">

          {/* Left — big stat + rating */}
          <div className={inView ? 'animate-slide-right' : 'opacity-0'}>
            <span className="sans-label text-crimson-700 mb-4 block">What Patients Say</span>

            {/* Giant rating number */}
            <div className="flex items-end gap-5 mb-6">
              <div className="font-fredoka text-[9rem] font-bold text-ink leading-none">{practice.google.rating}</div>
              <div className="pb-5">
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-gold-500 text-gold-500" />)}
                </div>
                <p className="text-gray-500 text-sm font-medium">{practice.google.reviews}+ Google Reviews</p>
                <a href={practice.google.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-crimson-700 text-xs font-bold mt-2 hover:underline">
                  Read on Google <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Accent */}
            <div className="accent-line mb-6" />

            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs">
              Real experiences from real families across Huntsville, TX.
            </p>

            {/* Navigation */}
            <div className="flex gap-3">
              <button onClick={prev}
                className="w-12 h-12 border-2 border-ink flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                aria-label="Previous review">
                <ArrowLeft size={16} />
              </button>
              <button onClick={next}
                className="w-12 h-12 border-2 border-crimson-700 bg-crimson-700 text-white flex items-center justify-center hover:bg-crimson-800 transition-colors"
                aria-label="Next review">
                <ArrowRight size={16} />
              </button>
              <div className="flex items-center gap-2 ml-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setIdx(i)}
                    className={`transition-all duration-300 ${i === idx ? 'w-8 h-2 bg-crimson-700' : 'w-2 h-2 bg-gray-200 hover:bg-gray-400'}`}
                    aria-label={`Go to review ${i + 1}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Right — featured review */}
          <div className={`relative ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            {/* Big quote */}
            <Quote size={80} className="text-crimson-700/8 absolute -top-4 -left-4" />

            <div className="bg-white p-8 sm:p-10 shadow-float relative">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.stars)].map((_, i) => <Star key={i} size={18} className="fill-gold-500 text-gold-500" />)}
              </div>

              {/* Quote */}
              <blockquote className="font-fredoka text-xl sm:text-2xl text-ink leading-relaxed mb-7 italic">
                "{t.quote}"
              </blockquote>

              {/* Attribution */}
              <div className="flex items-center justify-between flex-wrap gap-3 pt-5 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-crimson-700 flex items-center justify-center text-white font-bold font-fredoka">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-ink text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.location}</div>
                  </div>
                </div>
                <span className="text-xs bg-gold-100 text-gold-800 font-semibold px-3 py-1">{t.treatment}</span>
              </div>

              {/* Placeholder notice */}
              <p className="text-gray-300 text-[10px] mt-4 pt-3 border-t border-gray-50">
                [PLACEHOLDER: Replace with genuine consented patient testimonials before launch]
              </p>
            </div>

            {/* Red accent line on right */}
            <div className="absolute -right-2 top-6 bottom-6 w-1 bg-crimson-700" />
          </div>
        </div>
      </div>
    </section>
  );
}

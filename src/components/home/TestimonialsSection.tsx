import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { testimonials, practice } from '../../data/practice';

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const t = testimonials[idx];

  return (
    <section className="section bg-texture relative overflow-hidden" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <div className={`text-center mb-14 ${inView?'animate-slide-up':'opacity-0'}`}>
          <span className="tag-gold mb-3">Patient Voices</span>
          <h2 className="display-lg text-ink mt-2">
            Real Stories,{' '}
            <span className="text-red-gold">Real Smiles.</span>
          </h2>

          {/* Google rating prominent display */}
          <div className="inline-flex items-center gap-4 mt-6 bg-white rounded-pill px-6 py-3 shadow-lift">
            <div className="text-3xl font-extrabold text-ink">{practice.google.rating}</div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_,i) => <Star key={i} size={16} className="fill-gold-mid text-gold-mid"/>)}
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-ink">{practice.google.reviews}+ Reviews</div>
              <div className="text-ink/40 text-xs">on Google</div>
            </div>
          </div>
        </div>

        {/* ── FEATURED TESTIMONIAL ── */}
        <div className={`relative max-w-4xl mx-auto mb-10 ${inView?'animate-scale-in delay-200':'opacity-0'}`}>
          {/* Giant quote marks */}
          <Quote size={80} className="absolute -top-6 -left-4 text-red/8 rotate-180" aria-hidden="true"/>

          <div className="bg-white rounded-4xl p-8 sm:p-12 shadow-lift-lg relative overflow-hidden">
            {/* Gold accent top-right */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-light rounded-bl-4xl" aria-hidden="true"/>

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_,i) => <Star key={i} size={20} className="fill-gold-mid text-gold-mid"/>)}
              </div>

              {/* Quote */}
              <blockquote className="text-ink text-xl sm:text-2xl font-semibold leading-relaxed mb-7 italic">
                "{t.quote}"
              </blockquote>

              {/* Attribution */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-sand/50">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-red-gradient rounded-full flex items-center justify-center
                                  font-extrabold text-white text-base">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-extrabold text-ink text-sm">{t.name}</div>
                    <div className="text-ink/40 text-xs">{t.location}</div>
                  </div>
                </div>
                <span className="tag-gold">{t.treatment}</span>
              </div>
              <p className="text-ink/20 text-xs mt-4">
                [PLACEHOLDER: Replace with genuine consented patient testimonials before launch]
              </p>
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={() => setIdx(i => (i-1+testimonials.length)%testimonials.length)}
              className="w-11 h-11 rounded-full border-2 border-sand hover:border-red hover:bg-red hover:text-white
                         flex items-center justify-center transition-all duration-200 text-ink"
              aria-label="Previous">
              <ArrowLeft size={16}/>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_,i) => (
                <button key={i} onClick={() => setIdx(i)}
                  className={`rounded-full transition-all duration-300 ${i===idx?'w-7 h-3 bg-red':'w-3 h-3 bg-sand hover:bg-gold'}`}
                  aria-label={`Review ${i+1}`}/>
              ))}
            </div>
            <button onClick={() => setIdx(i => (i+1)%testimonials.length)}
              className="w-11 h-11 rounded-full border-2 border-red bg-red text-white
                         flex items-center justify-center hover:bg-red-dark transition-colors"
              aria-label="Next">
              <ArrowRight size={16}/>
            </button>
          </div>
        </div>

        {/* Grid of 3 mini reviews */}
        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          {testimonials.slice(0,3).map((r,i) => (
            <div key={r.id}
              className={`card-warm p-5 hover-lift ${inView?'animate-scale-in':'opacity-0'}`}
              style={{animationDelay:`${(i+3)*80}ms`}}>
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.stars)].map((_,j) => <Star key={j} size={13} className="fill-gold-mid text-gold-mid"/>)}
              </div>
              <p className="text-ink/70 text-sm italic leading-relaxed mb-3">"{r.quote}"</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-ink text-xs">{r.name}</span>
                <span className="text-ink/40 text-xs">{r.treatment}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href={practice.google.link} target="_blank" rel="noopener noreferrer"
            className="btn-cream inline-flex">
            <ExternalLink size={14}/> Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}

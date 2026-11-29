import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { faqs } from '../../data/practice';

export default function FAQPreview() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const preview = faqs.slice(0, 6);

  return (
    <section className="bg-ink section" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-[320px_1fr] gap-16 items-start">

          {/* Left — sticky heading */}
          <div className={`lg:sticky lg:top-28 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            <span className="sans-label text-gold-400 mb-3 block">Common Questions</span>
            <h2 className="font-fredoka text-3xl sm:text-4xl text-white mb-5">
              Got<br /><span className="italic text-gold-400">Questions?</span>
            </h2>
            <div className="w-12 h-1 bg-crimson-700 mb-6" />
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              We've answered the most common questions patients ask us. Can't find yours?
            </p>
            <div className="space-y-3">
              <Link to="/contact" className="btn-secondary inline-flex text-sm w-full justify-between">
                Contact Us <ArrowRight size={14} />
              </Link>
              <Link to="/faqs" className="btn-ghost inline-flex text-sm w-full justify-between">
                All FAQs <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right — accordion */}
          <div className={`space-y-0 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            {preview.map((faq, i) => (
              <div key={faq.id} className="border-b border-white/10 last:border-b-0">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left py-5 flex items-start justify-between gap-4 group"
                  aria-expanded={open === i}>
                  <span className={`font-semibold text-sm leading-snug transition-colors ${open === i ? 'text-gold-400' : 'text-white group-hover:text-gold-300'}`}>
                    {faq.q}
                  </span>
                  <span className={`shrink-0 w-6 h-6 flex items-center justify-center transition-colors mt-0.5 ${open === i ? 'text-gold-400' : 'text-white/40'}`}>
                    {open === i ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {open === i && (
                  <div className="pb-5 pr-10">
                    <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

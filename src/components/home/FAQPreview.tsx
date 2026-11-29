import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { faqs } from '../../data/practice';

export default function FAQPreview() {
  const [open, setOpen] = useState<number|null>(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section bg-texture" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-[340px_1fr] gap-14 items-start">

          {/* Sticky left */}
          <div className={`lg:sticky lg:top-28 ${inView?'animate-slide-right':'opacity-0'}`}>
            <span className="tag-red mb-3">FAQ</span>
            <h2 className="display-md text-ink mt-2 mb-5">
              Common Questions,<br/>
              <span className="text-red-gold">Honest Answers.</span>
            </h2>
            <div className="w-12 h-1.5 bg-gold rounded-full mb-5"/>
            <p className="body-md mb-8">
              We've answered the questions patients ask most. Still have one? We're just a call away.
            </p>
            <div className="space-y-3">
              <Link to="/contact" className="btn-red w-full justify-between">
                Contact Us <ArrowRight size={14}/>
              </Link>
              <Link to="/faqs" className="btn-cream w-full justify-between">
                All FAQs <ArrowRight size={14}/>
              </Link>
            </div>
          </div>

          {/* Accordion */}
          <div className={`space-y-3 ${inView?'animate-slide-left':'opacity-0'}`}>
            {faqs.slice(0,7).map((faq,i) => (
              <div key={faq.id}
                className={`card overflow-hidden ${open===i?'ring-2 ring-red/20':''} transition-all duration-300`}>
                <button
                  onClick={() => setOpen(open===i?null:i)}
                  className="w-full text-left px-6 py-5 flex items-start justify-between gap-4
                             hover:bg-cream-warm transition-colors"
                  aria-expanded={open===i}>
                  <span className={`font-bold text-sm leading-snug transition-colors ${open===i?'text-red':'text-ink'}`}>
                    {faq.q}
                  </span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    open===i ? 'bg-red text-white' : 'bg-cream-dark text-ink'
                  }`}>
                    {open===i ? <Minus size={14}/> : <Plus size={14}/>}
                  </span>
                </button>
                {open===i && (
                  <div className="px-6 pb-5">
                    <p className="text-ink/60 text-sm leading-relaxed border-t border-sand/50 pt-4">{faq.a}</p>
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

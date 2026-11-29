import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { faqs } from '../../data/practice';

export function FAQPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openId, setOpenId] = useState<number | null>(null);
  const preview = faqs.slice(0, 6);

  return (
    <section className="section" style={{ background: '#fdf8f1' }} aria-labelledby="faq-heading" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-5 gap-14 items-start">
          {/* Left sticky column */}
          <div className={`lg:col-span-2 lg:sticky lg:top-28 transition-all duration-700 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="pill bg-gold-100 text-gold-700 mb-5">FAQs</div>
            <h2 id="faq-heading" className="display-md text-charcoal mb-4">
              Frequently Asked Questions
            </h2>
            <div className="divider-gold mb-5" />
            <p className="body-md mb-8">
              Have questions? We have answers. Browse our most common questions, or contact us for anything else.
            </p>
            <div className="space-y-3">
              <Link to="/faqs" className="btn-crimson w-full text-sm justify-center">
                View All FAQs
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </Link>
              <Link to="/contact" className="btn-outline-crimson w-full text-sm justify-center">
                Ask Us Anything
              </Link>
            </div>
          </div>

          {/* Right accordion */}
          <div className={`lg:col-span-3 space-y-3 transition-all duration-700 delay-200 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            {preview.map((faq) => (
              <div key={faq.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-crimson-50 transition-colors"
                  aria-expanded={openId === faq.id}
                >
                  <span className="font-semibold text-charcoal text-sm">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 text-crimson-700 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3 animate-fade-in">
                    {faq.a}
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

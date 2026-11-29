import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { services } from '../data/services';
import { practice } from '../data/practice';

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const service = services.find(s => s.id === id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm">
        <div className="text-center px-4">
          <div className="text-7xl mb-4">🦷</div>
          <h1 className="text-4xl font-bold text-charcoal mb-3">Service Not Found</h1>
          <p className="text-gray-600 mb-6">We couldn't find that service. Please browse all our services below.</p>
          <Link to="/services" className="btn-crimson">View All Services</Link>
        </div>
      </div>
    );
  }

  const related = services.filter(s => s.id !== service.id && s.category === service.category).slice(0, 3);
  const otherRelated = services.filter(s => s.id !== service.id && s.category !== service.category).slice(0, 3 - related.length);
  const relatedServices = [...related, ...otherRelated].slice(0, 3);

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={service.heroImg}
          alt={service.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="bg-hero absolute inset-0" />
        <div className="relative z-10 wrap h-full flex flex-col justify-end pb-10">
          <div className="pill bg-gold-500/20 text-gold-300 mb-3">{service.emoji} {service.category.charAt(0).toUpperCase() + service.category.slice(1)}</div>
          <h1 className="display-lg text-white mb-2">{service.name}</h1>
          <p className="text-white/80 text-sm max-w-xl">{service.tagline}</p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-crimson-50 border-b border-crimson-100">
        <div className="wrap py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-crimson-700 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/services" className="hover:text-crimson-700 transition-colors">Services</Link>
          <span>/</span>
          <span className="text-crimson-700 font-semibold">{service.name}</span>
        </div>
      </div>

      {/* Main content + Sidebar */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* About */}
              <div className="card p-8">
                <h2 className="display-md text-charcoal mb-4">About {service.name}</h2>
                <div className="divider-gold mb-5" />
                <p className="body-lg text-gray-600 leading-loose">{service.about}</p>
              </div>

              {/* Benefits */}
              <div className="card p-8">
                <h2 className="text-xl font-bold text-charcoal mb-5">Benefits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map(b => (
                    <div key={b} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-crimson-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-crimson-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                      </div>
                      <span className="text-gray-600 text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process timeline */}
              <div className="card p-8">
                <h2 className="text-xl font-bold text-charcoal mb-6">What to Expect</h2>
                <div className="space-y-5">
                  {service.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-crimson-700 text-white text-sm font-bold flex items-center justify-center">
                          {i + 1}
                        </div>
                        {i < service.steps.length - 1 && <div className="w-0.5 h-6 bg-crimson-100 mt-1" />}
                      </div>
                      <div className="pt-1">
                        <p className="text-charcoal text-sm font-medium">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {service.faqs.length > 0 && (
                <div className="card p-8">
                  <h2 className="text-xl font-bold text-charcoal mb-5">Common Questions</h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-crimson-50 transition-colors"
                          aria-expanded={openFaq === i}
                        >
                          <span className="font-semibold text-charcoal text-sm">{faq.q}</span>
                          <svg
                            className={`w-4 h-4 text-crimson-700 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                          ><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        {openFaq === i && (
                          <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3 animate-fade-in">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* At a glance */}
              <div className="card p-6 sticky top-28">
                <h3 className="font-bold text-charcoal mb-4">At a Glance</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-crimson-700 text-lg">⏱</span>
                    <div>
                      <div className="text-xs text-gray-400 font-medium">Duration</div>
                      <div className="text-sm text-charcoal font-semibold">{service.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-500 text-lg">💰</span>
                    <div>
                      <div className="text-xs text-gray-400 font-medium">Price</div>
                      <div className="text-sm text-charcoal font-semibold">{service.price}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-crimson-700 text-lg">🏷️</span>
                    <div>
                      <div className="text-xs text-gray-400 font-medium">Category</div>
                      <div className="text-sm text-charcoal font-semibold capitalize">{service.category}</div>
                    </div>
                  </div>
                </div>
                <div className="divider-gold my-5" />
                <div className="space-y-3">
                  <Link to="/contact" className="btn-crimson w-full text-sm justify-center">
                    Book This Service
                  </Link>
                  <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-crimson w-full text-sm justify-center">
                    Call {practice.contact.phone}
                  </a>
                </div>
                <p className="text-xs text-gray-400 text-center mt-4">
                  Free consultation. No commitment required.
                </p>
              </div>
            </div>
          </div>

          {/* Related services */}
          {relatedServices.length > 0 && (
            <div className="mt-16">
              <h2 className="display-md text-charcoal mb-8 text-center">Related Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedServices.map(s => (
                  <Link key={s.id} to={`/services/${s.id}`} className="treatment-card card overflow-hidden group">
                    <div className="relative h-40 overflow-hidden">
                      <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/50 to-transparent" />
                      <div className="absolute bottom-2 left-3 text-xl">{s.emoji}</div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-charcoal text-sm group-hover:text-crimson-700 transition-colors">{s.name}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

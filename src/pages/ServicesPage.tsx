import { useState } from 'react';
import { Link } from 'react-router-dom';
import { services, serviceCategories } from '../data/services';
import { practice } from '../data/practice';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Dental Services</div>
          <h1 className="display-lg text-white mb-4">Our Services</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            Comprehensive dental care for every member of your family — from routine cleanings to dental implants and smile makeovers.
          </p>
        </div>
      </section>

      {/* Insurance banner */}
      <div className="bg-gold-500 text-white">
        <div className="wrap py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-semibold text-sm">💳 We accept most major insurance plans — and offer flexible financing options!</p>
          <Link to="/new-patients" className="bg-white text-gold-700 font-bold text-sm px-5 py-2 rounded-xl hover:bg-gold-50 transition-colors flex-shrink-0">
            Insurance Info →
          </Link>
        </div>
      </div>

      {/* Services listing */}
      <section className="section bg-warm">
        <div className="wrap">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-crimson-700 text-white shadow-crimson'
                    : 'bg-white text-charcoal hover:bg-crimson-50 hover:text-crimson-700 shadow-sm'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map(s => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="treatment-card card overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/70 to-transparent" />
                  {s.popular && (
                    <div className="absolute top-3 right-3 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">Popular</div>
                  )}
                  <div className="absolute bottom-3 left-3 text-2xl">{s.emoji}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="font-bold text-charcoal text-base group-hover:text-crimson-700 transition-colors">{s.name}</h2>
                    <span className="text-xs capitalize bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full whitespace-nowrap">{s.category}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{s.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      ⏱ {s.duration}
                    </span>
                    <span className="text-crimson-700 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">No services found in this category.</div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-crimson-section">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-4">Not Sure Which Service You Need?</h2>
          <p className="body-lg text-white/70 max-w-xl mx-auto mb-8">
            Call us or book a consultation — we'll assess your needs and recommend the best treatment plan for your smile.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-gold">Book a Consultation</Link>
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white">Call Us: {practice.contact.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

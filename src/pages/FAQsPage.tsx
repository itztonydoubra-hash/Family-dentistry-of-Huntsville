import { useState } from 'react';
import { Link } from 'react-router-dom';
import { faqs, faqCategories } from '../data/practice';
import { practice } from '../data/practice';

export default function FAQsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = faqs.filter(f => {
    const matchesSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'all' || f.cat === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Help Center</div>
          <h1 className="display-lg text-white mb-4">Frequently Asked Questions</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto mb-8">
            Find answers to our most common questions, or contact us and we'll be happy to help.
          </p>
          {/* Search */}
          <div className="max-w-lg mx-auto relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 backdrop-blur-sm"
              aria-label="Search FAQs"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-warm">
        <div className="wrap">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {faqCategories.map(cat => (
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

          {/* Results count */}
          {search && (
            <p className="text-center text-gray-500 text-sm mb-6">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
            </p>
          )}

          {/* Accordion */}
          <div className="max-w-3xl mx-auto space-y-3">
            {filtered.map(faq => (
              <div key={faq.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-crimson-50 transition-colors"
                  aria-expanded={openId === faq.id}
                >
                  <span className="font-semibold text-charcoal text-sm">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 text-crimson-700 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  ><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <div className="text-4xl mb-3">🔍</div>
                <p>No questions found. Try a different search or category.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="wrap-md text-center">
          <div className="text-4xl mb-4">💬</div>
          <h2 className="display-md text-charcoal mb-4">Still Have Questions?</h2>
          <p className="body-lg max-w-xl mx-auto mb-8">
            Our friendly team is here to help! Call, text, or send us a message and we'll get back to you quickly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-crimson">Call {practice.contact.phone}</a>
            <Link to="/contact" className="btn-outline-crimson">Send a Message</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

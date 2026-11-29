import { Link } from 'react-router-dom';
import { practice, testimonials } from '../data/practice';

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < count ? 'text-gold-500' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Patient Reviews</div>
          <h1 className="display-lg text-white mb-4">What Our Patients Say</h1>
          <div className="divider-gold mx-auto mb-5" />
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => <span key={i} className="text-gold-400 text-2xl">★</span>)}
            </div>
            <span className="text-white font-extrabold text-3xl">{practice.google.rating}</span>
            <span className="text-white/60 text-sm">{practice.google.reviews} Google reviews</span>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-gold-50 border-b border-gold-200">
        <div className="wrap py-4">
          <p className="text-gold-800 text-sm text-center">
            ⚠️ <strong>Important:</strong> All testimonials below are <strong>placeholder examples only</strong>. Genuine patient testimonials with written patient consent must be provided by the practice before publication. Do not publish fabricated reviews.
          </p>
        </div>
      </div>

      {/* Reviews grid */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="card p-7">
                <Stars count={t.stars} />
                <blockquote className="text-gray-600 text-sm italic leading-relaxed mt-3 mb-4">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-charcoal text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-crimson-700 font-medium">{t.treatment}</div>
                    <div className="text-xs text-gray-400">{t.source}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-crimson-section">
        <div className="wrap text-center">
          <div className="text-4xl mb-4">⭐</div>
          <h2 className="display-md text-white mb-4">Love Your Smile?</h2>
          <p className="body-lg text-white/70 max-w-xl mx-auto mb-8">
            We'd be honoured if you shared your experience! Your review helps other families in Huntsville find quality dental care.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={practice.google.link} target="_blank" rel="noopener noreferrer" className="btn-gold">
              ⭐ Leave a Google Review
            </a>
            <Link to="/contact" className="btn-outline-white">Book an Appointment</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

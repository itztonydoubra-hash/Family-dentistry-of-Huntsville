import { Link } from 'react-router-dom';
import { services } from '../data/services';
import { practice } from '../data/practice';

export default function PricingPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Pricing</div>
          <h1 className="display-lg text-white mb-4">Dental Service Pricing</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            Transparent pricing information and financing options for your dental care.
          </p>
        </div>
      </section>

      {/* Important disclaimer */}
      <div className="bg-gold-50 border-b border-gold-200">
        <div className="wrap py-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <h2 className="font-bold text-gold-800 mb-2">Important Pricing Disclaimer</h2>
                <p className="text-gold-700 text-sm leading-relaxed">
                  All pricing shown on this page is <strong>placeholder only</strong> and does not represent actual treatment costs. Dental fees vary depending on individual patient needs, treatment complexity, insurance coverage, and other factors. <strong>We always provide a written treatment estimate before beginning any procedure.</strong> Contact our office for a personalized quote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Written estimates */}
      <section className="section bg-warm">
        <div className="wrap-md text-center">
          <div className="pill bg-crimson-100 text-crimson-700 mb-5">Our Commitment</div>
          <h2 className="display-md text-charcoal mb-5">We Always Provide Written Estimates</h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="body-lg max-w-2xl mx-auto mb-8">
            Before we begin any treatment, we will provide you with a clear, written cost estimate. We discuss all treatment options and costs with you in advance so there are never any surprises. Your trust and confidence are important to us.
          </p>
          <Link to="/contact" className="btn-crimson">Request a Quote</Link>
        </div>
      </section>

      {/* Services pricing table */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center mb-10">
            <h2 className="display-md text-charcoal mb-3">Service Pricing Guide</h2>
            <p className="body-md max-w-xl mx-auto">All prices below are placeholders. Contact us for actual pricing.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl shadow-card">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-crimson-700 text-white">
                  <th className="px-6 py-4 font-bold text-sm">Service</th>
                  <th className="px-6 py-4 font-bold text-sm">Category</th>
                  <th className="px-6 py-4 font-bold text-sm">Duration</th>
                  <th className="px-6 py-4 font-bold text-sm">Price</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s, i) => (
                  <tr key={s.id} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-crimson-50/30'}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-semibold text-charcoal text-sm">
                        <span>{s.emoji}</span>
                        <Link to={`/services/${s.id}`} className="hover:text-crimson-700 transition-colors">{s.name}</Link>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs capitalize text-gray-500">{s.category}</td>
                    <td className="px-6 py-4 text-xs text-gray-500">{s.duration}</td>
                    <td className="px-6 py-4">
                      <span className="bg-gold-100 text-gold-700 text-xs font-bold px-3 py-1 rounded-full">{s.price}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="pill bg-crimson-100 text-crimson-700 mb-5">Insurance</div>
              <h2 className="display-md text-charcoal mb-5">We Accept Most Insurance</h2>
              <div className="divider-gold mb-6" />
              <p className="body-md mb-5">
                We accept most major dental insurance plans. Our team will work with your insurance company to maximize your benefits and minimize your out-of-pocket costs.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {practice.insurance.plans.map(plan => (
                  <div key={plan} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-crimson-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                    {plan}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 italic">{practice.insurance.note}</p>
              <div className="mt-4">
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-crimson text-sm">Call to Verify Coverage</a>
              </div>
            </div>

            <div>
              <div className="pill bg-gold-100 text-gold-700 mb-5">Financing</div>
              <h2 className="display-md text-charcoal mb-5">Flexible Financing</h2>
              <div className="divider-gold mb-6" />
              <div className="card p-6 mb-4">
                <div className="text-3xl mb-3">💳</div>
                <h3 className="font-bold text-charcoal text-base mb-2">CareCredit</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">
                  Apply for CareCredit healthcare financing with low monthly payment options. Many patients qualify for 0% interest promotional periods.
                </p>
                <p className="text-xs text-gray-400 italic">[PLACEHOLDER: Confirm specific CareCredit terms with practice before launch]</p>
              </div>
              <div className="card p-6">
                <div className="text-3xl mb-3">💵</div>
                <h3 className="font-bold text-charcoal text-base mb-2">Payment Methods Accepted</h3>
                <div className="flex flex-wrap gap-2">
                  {['Cash', 'Visa', 'Mastercard', 'American Express', 'Debit'].map(m => (
                    <span key={m} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-crimson-section">
        <div className="wrap text-center">
          <h2 className="display-md text-white mb-4">Get Your Personalized Quote</h2>
          <p className="body-lg text-white/70 max-w-xl mx-auto mb-8">
            Every patient's dental needs are unique. Contact us for a personalized treatment plan and cost estimate.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-gold">Contact Us Today</Link>
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white">{practice.contact.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

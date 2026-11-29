import { Link } from 'react-router-dom';
import { practice } from '../data/practice';

const steps = [
  { step: '1', title: 'Contact Us', desc: 'Call, text, or use our online booking form to schedule your first appointment. Let us know you\'re a new patient.' },
  { step: '2', title: 'Complete Forms', desc: 'We\'ll email you new patient forms to complete before your visit, saving you time at the office.' },
  { step: '3', title: 'Arrive & Check In', desc: 'Arrive 10–15 minutes early. Bring your ID, insurance card, and completed forms.' },
  { step: '4', title: 'Your First Visit', desc: 'Meet our friendly team, complete your comprehensive exam, and start your journey to a healthier smile!' },
];

const bringItems = [
  'Valid photo ID',
  'Dental insurance card (if applicable)',
  'Completed new patient forms',
  'List of current medications',
  'Previous dental records (if available)',
  'List of any dental concerns or questions',
];

export default function NewPatientsPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">New Patients</div>
          <h1 className="display-lg text-white mb-4">Welcome, New Patients!</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            We're so glad you chose Family Dentistry of Huntsville. Here's everything you need to know about your first visit.
          </p>
        </div>
      </section>

      {/* 4-step registration */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="pill bg-gold-100 text-gold-700 mb-4">Getting Started</div>
            <h2 className="display-md text-charcoal mb-3">Your First Visit in 4 Easy Steps</h2>
            <div className="divider-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {steps.map((s) => (
              <div key={s.step} className="card p-7 text-center">
                <div className="w-14 h-14 rounded-full bg-crimson-700 text-white text-xl font-extrabold flex items-center justify-center mx-auto mb-4 shadow-crimson">
                  {s.step}
                </div>
                <h3 className="font-bold text-charcoal text-base mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to bring */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="pill bg-crimson-100 text-crimson-700 mb-5">Checklist</div>
              <h2 className="display-md text-charcoal mb-5">What to Bring</h2>
              <div className="divider-gold mb-6" />
              <ul className="space-y-3">
                {bringItems.map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-card-lg">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop&q=85"
                alt="Comfortable dental office waiting area"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="text-center mb-10">
            <div className="pill bg-gold-100 text-gold-700 mb-4">Insurance</div>
            <h2 className="display-md text-charcoal mb-3">Insurance We Accept</h2>
            <div className="divider-gold mx-auto mb-5" />
            <p className="body-md max-w-xl mx-auto">
              We accept most major dental insurance plans. Please call us to verify your specific coverage before your appointment.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {practice.insurance.plans.map(plan => (
              <div key={plan} className="card p-4 text-center">
                <div className="text-2xl mb-2">🛡️</div>
                <p className="text-xs font-semibold text-charcoal">{plan}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gold-700 text-sm font-semibold">
            ⚠️ {practice.insurance.note}
          </p>
        </div>
      </section>

      {/* Financing */}
      <section className="section bg-white">
        <div className="wrap-md">
          <div className="text-center mb-10">
            <div className="pill bg-crimson-100 text-crimson-700 mb-4">Financing</div>
            <h2 className="display-md text-charcoal mb-3">Flexible Payment Options</h2>
            <div className="divider-gold mx-auto mb-5" />
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card p-7">
              <div className="text-3xl mb-3">💳</div>
              <h3 className="font-bold text-charcoal text-lg mb-2">CareCredit Financing</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                CareCredit is a healthcare credit card that lets you pay for treatment over time with low or no-interest payment plans. Apply online or at our office.
              </p>
              <p className="text-xs text-gray-400 italic">[PLACEHOLDER: Confirm available CareCredit terms with practice]</p>
            </div>
            <div className="card p-7">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="font-bold text-charcoal text-lg mb-2">Other Options</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                We accept major credit cards, debit cards, and cash. We'll always provide you with a written treatment estimate before beginning any treatment.
              </p>
              <p className="text-xs text-gray-400 italic">{practice.financing.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* HIPAA privacy notice */}
      <section className="section bg-crimson-50">
        <div className="wrap-md text-center">
          <div className="pill bg-crimson-100 text-crimson-700 mb-5">Your Privacy</div>
          <h2 className="display-md text-charcoal mb-4">HIPAA Privacy Notice</h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="body-md max-w-2xl mx-auto mb-4">
            Your health information is protected by law. We are committed to protecting the privacy and security of your personal health information in accordance with the Health Insurance Portability and Accountability Act (HIPAA).
          </p>
          <p className="body-md max-w-2xl mx-auto mb-8">
            You will receive our full HIPAA Notice of Privacy Practices at your first visit and can request a copy at any time.
          </p>
          <Link to="/hipaa-notice" className="btn-crimson">View HIPAA Notice →</Link>
        </div>
      </section>

      {/* Comfortable environment */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=600&fit=crop&q=85"
                alt="Comfortable dental treatment room"
                className="rounded-3xl shadow-card-lg w-full h-80 object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <div className="pill bg-gold-100 text-gold-700 mb-5">Comfort First</div>
              <h2 className="display-md text-charcoal mb-5">Your Comfort Is Our Priority</h2>
              <div className="divider-gold mb-6" />
              <p className="body-lg text-gray-600 mb-6">
                We understand dental visits can feel overwhelming. Our team is trained to ensure you feel welcomed, informed, and completely at ease. Sedation options are available.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-crimson">Book Your Visit</Link>
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-crimson">Call Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import { Link } from 'react-router-dom';
import { practice } from '../data/practice';

const emergencyTypes = [
  { icon: '🦷', title: 'Severe Toothache', desc: 'Persistent, severe pain that may indicate infection or nerve damage. Call us immediately.' },
  { icon: '😬', title: 'Chipped or Broken Tooth', desc: 'Save any broken pieces. Rinse mouth with warm water. Apply gauze to any bleeding areas.' },
  { icon: '💫', title: 'Knocked-Out Tooth', desc: 'Handle by the crown, not the root. Keep moist. See us within 30–60 minutes if possible.' },
  { icon: '🔴', title: 'Lost Filling or Crown', desc: 'Temporary over-the-counter cement can help. Call us for prompt re-cementation.' },
  { icon: '🫧', title: 'Dental Abscess', desc: 'A serious infection that can spread. Signs include severe pain, swelling, and fever. Call immediately.' },
  { icon: '🩸', title: 'Soft Tissue Injury', desc: 'Injuries to lips, gums, or tongue. Apply pressure to control bleeding. Call if bleeding doesn\'t stop.' },
];

const steps = [
  { step: '1', title: 'Call Us Immediately', desc: `Call ${practice.contact.phone} — we reserve daily slots for dental emergencies.` },
  { step: '2', title: 'Describe Your Situation', desc: 'Tell us your symptoms and how the injury occurred so we can prepare appropriately.' },
  { step: '3', title: 'Follow Phone Instructions', desc: 'Our team will give you immediate guidance on what to do before arriving.' },
  { step: '4', title: 'Come In Right Away', desc: 'We\'ll see you as quickly as possible to relieve pain and address the emergency.' },
];

export default function EmergencyPage() {
  return (
    <main className="page-enter">
      {/* Emergency hero */}
      <section className="bg-crimson-700 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-crimson-600/30 blur-3xl pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Dental Emergencies</div>
          <div className="text-6xl mb-4 animate-pulse">🚨</div>
          <h1 className="display-lg text-white mb-4">Dental Emergency?</h1>
          <div className="w-14 h-1 bg-gold-500 rounded-full mx-auto mb-5" />
          <p className="body-lg text-white/80 max-w-xl mx-auto mb-8">
            Don't wait. Call us immediately — we reserve time each day for emergency patients and will see you as soon as possible.
          </p>
          <a
            href={`tel:${practice.contact.phoneRaw}`}
            className="inline-flex items-center gap-3 bg-white text-crimson-700 font-extrabold text-lg px-8 py-5 rounded-2xl shadow-card-lg hover:shadow-card animate-pulse-gold transition-all"
          >
            <svg className="w-6 h-6 animate-bounce" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
            Call Now: {practice.contact.phone}
          </a>
        </div>
      </section>

      {/* Emergency box */}
      <div className="bg-crimson-950 text-white">
        <div className="wrap py-6 text-center space-y-2">
          <p className="font-bold">📞 Main Line: <a href={`tel:${practice.contact.phoneRaw}`} className="text-gold-400 hover:underline">{practice.contact.phone}</a></p>
          <p className="text-white/60 text-sm">After hours: Call main number and follow voicemail instructions for emergency guidance.</p>
          <p className="text-crimson-300 text-xs">⚠️ If you are experiencing a life-threatening emergency, call <strong>911</strong> immediately.</p>
        </div>
      </div>

      {/* Emergency types */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="pill bg-crimson-100 text-crimson-700 mb-4">Common Emergencies</div>
            <h2 className="display-md text-charcoal mb-3">Types of Dental Emergencies We Treat</h2>
            <div className="divider-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyTypes.map(e => (
              <div key={e.title} className="card p-7">
                <div className="text-3xl mb-3">{e.icon}</div>
                <h3 className="font-bold text-charcoal mb-2">{e.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency process */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="pill bg-gold-100 text-gold-700 mb-4">What To Do</div>
            <h2 className="display-md text-charcoal mb-3">Our Emergency Process</h2>
            <div className="divider-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(s => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-crimson-700 text-white text-xl font-extrabold flex items-center justify-center mx-auto mb-4 shadow-crimson">
                  {s.step}
                </div>
                <h3 className="font-bold text-charcoal text-sm mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* During hours vs after hours */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-8 border-l-4 border-crimson-700">
              <h3 className="font-extrabold text-charcoal text-lg mb-4">🕐 During Office Hours</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2"><span className="text-crimson-700 font-bold">1.</span> Call {practice.contact.phone} immediately.</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold">2.</span> Explain your emergency — we'll prioritize your appointment.</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold">3.</span> Follow any first-aid guidance given over the phone.</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold">4.</span> Come directly to our office.</li>
              </ul>
            </div>
            <div className="card p-8 border-l-4 border-gold-500">
              <h3 className="font-extrabold text-charcoal text-lg mb-4">🌙 After Hours</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2"><span className="text-gold-600 font-bold">1.</span> Call our main number: {practice.contact.phone}</li>
                <li className="flex gap-2"><span className="text-gold-600 font-bold">2.</span> Listen to the voicemail message for after-hours emergency instructions.</li>
                <li className="flex gap-2"><span className="text-gold-600 font-bold">3.</span> [PLACEHOLDER: After-hours emergency contact information to be provided by practice]</li>
              </ul>
              <div className="mt-5 p-3 bg-crimson-50 rounded-xl">
                <p className="text-crimson-700 text-xs font-bold">⚠️ Life-Threatening Emergency?</p>
                <p className="text-crimson-600 text-xs mt-1">If you have difficulty breathing, severe facial swelling, or other life-threatening symptoms — call <strong>911</strong> or go to the nearest emergency room immediately.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-crimson-section">
        <div className="wrap text-center">
          <div className="text-5xl mb-4 animate-pulse">🦷</div>
          <h2 className="display-md text-white mb-4">Don't Suffer in Pain</h2>
          <p className="body-lg text-white/70 max-w-xl mx-auto mb-8">
            Dental emergencies are always taken seriously at Family Dentistry of Huntsville. Call us now and we'll take care of you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-gold text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
              Call Now: {practice.contact.phone}
            </a>
            <Link to="/contact" className="btn-outline-white text-sm">Other Contact Options</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

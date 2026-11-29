import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { practice } from '../../data/practice';

const steps = [
  { icon: '📞', title: 'Call or Book Online', desc: 'Contact us by phone, our booking form, or text message.' },
  { icon: '📋', title: 'Complete Your Forms', desc: 'We\'ll send new patient forms in advance for a smooth arrival.' },
  { icon: '😊', title: 'Enjoy Your Visit', desc: 'Relax in our comfortable office and let us take care of your smile.' },
];

export function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-crimson-section relative overflow-hidden" aria-labelledby="cta-heading" ref={ref}>
      {/* Decorations */}
      <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-crimson-800/20 blur-3xl pointer-events-none" />

      <div className="wrap relative z-10">
        {/* Tooth icon */}
        <div className={`text-center mb-8 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 text-5xl mb-4 animate-bounce-soft">
            🦷
          </div>
          <h2 id="cta-heading" className="display-lg text-white mb-4">
            Ready for Your <span className="text-gradient-gold">Best Smile?</span>
          </h2>
          <p className="body-lg text-white/70 max-w-xl mx-auto">
            Take the first step toward a healthier, more beautiful smile. Booking is fast, easy, and always worth it.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`text-center transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="text-white font-bold text-sm mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-10 transition-all duration-700 delay-400 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <Link to="/contact" className="btn-gold text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>
            Book Online
          </Link>
          <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
            Call Us
          </a>
          <a href={`sms:${practice.contact.sms}`} className="btn-outline-white text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/></svg>
            Text Us
          </a>
        </div>

        {/* Reassurance points */}
        <div className={`flex flex-wrap justify-center gap-6 transition-all duration-700 delay-500 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          {[
            'No Hidden Fees',
            'Insurance Accepted',
            'All Ages Welcome',
            'Emergency Slots Available',
            'New Patients Welcome',
          ].map(point => (
            <div key={point} className="flex items-center gap-2 text-white/70 text-sm">
              <span className="text-gold-400 font-bold">✓</span>
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

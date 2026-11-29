import { Link } from 'react-router-dom';
import { team } from '../data/practice';

export default function TeamPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Our People</div>
          <h1 className="display-lg text-white mb-4">Meet Our Team</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            Our compassionate, experienced team of licensed professionals is dedicated to your oral health and comfort.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-gold-50 border-b border-gold-200">
        <div className="wrap py-4">
          <p className="text-gold-800 text-sm text-center">
            ⚠️ <strong>Placeholder Data:</strong> Team names, credentials, bios, and photos are placeholders. All clinical staff information must be verified with the practice before publication.
          </p>
        </div>
      </div>

      {/* License verification */}
      <div className="bg-crimson-50 border-b border-crimson-100">
        <div className="wrap py-4">
          <p className="text-crimson-800 text-sm text-center">
            ✅ All clinical team members are licensed by the{' '}
            <strong>Texas State Board of Dental Examiners (TSBDE)</strong>.{' '}
            <a href="https://tsbde.texas.gov" target="_blank" rel="noopener noreferrer" className="text-crimson-700 font-bold underline hover:text-crimson-900">
              Verify at tsbde.texas.gov →
            </a>
          </p>
        </div>
      </div>

      {/* Team grid */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map(member => (
              <div key={member.id} className="card-lg overflow-hidden flex flex-col sm:flex-row">
                {/* Photo */}
                <div className="sm:w-48 flex-shrink-0">
                  <img
                    src={member.photo}
                    alt={member.photoAlt}
                    className="w-full sm:h-full h-56 object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Info */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-1">{member.dept}</div>
                    <h2 className="font-extrabold text-charcoal text-lg mb-0.5">{member.name}</h2>
                    <p className="text-crimson-700 font-semibold text-sm mb-3">{member.role}</p>
                    <div className="space-y-1 mb-4 text-xs text-gray-500">
                      <div><span className="font-semibold text-charcoal">Credentials:</span> {member.credentials}</div>
                      <div><span className="font-semibold text-charcoal">License:</span> {member.license}</div>
                      <div><span className="font-semibold text-charcoal">Education:</span> {member.education}</div>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{member.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map(sp => (
                        <span key={sp} className="text-xs bg-crimson-50 text-crimson-700 px-3 py-1 rounded-full font-medium">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support team */}
      <section className="section bg-white">
        <div className="wrap-md text-center">
          <h2 className="display-md text-charcoal mb-4">Our Support Team</h2>
          <p className="body-lg max-w-xl mx-auto mb-6 text-gray-600">
            Behind every great dental visit is an incredible support team. Our dental assistants, front desk coordinators, and hygiene support staff are dedicated to making your experience exceptional from check-in to check-out.
          </p>
          <p className="text-gray-400 text-sm italic mb-8">[PLACEHOLDER: Support team bios and photos to be provided by the practice]</p>
          <Link to="/contact" className="btn-crimson">Book an Appointment</Link>
        </div>
      </section>
    </main>
  );
}

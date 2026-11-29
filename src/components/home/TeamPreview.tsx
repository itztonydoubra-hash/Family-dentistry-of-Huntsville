import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { team } from '../../data/practice';

export function TeamPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-crimson-950 bg-dot-gold relative overflow-hidden" aria-labelledby="team-heading">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-crimson-800/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

      <div className="wrap relative z-10" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="pill bg-gold-500/20 text-gold-400 mb-4">Our Team</div>
          <h2 id="team-heading" className="display-md text-white mb-4">
            Meet the Faces Behind Your Smile
          </h2>
          <div className="divider-gold mx-auto mb-4" />
          <p className="body-lg text-white/60 max-w-2xl mx-auto">
            Our dedicated team of licensed dental professionals is committed to providing you with exceptional, personalized care.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.slice(0, 4).map((member, i) => (
            <div
              key={member.id}
              className={`group relative transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
                {/* Photo */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.photoAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson-950/60 to-transparent" />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-white text-sm mb-0.5">{member.name}</h3>
                  <p className="text-gold-400 text-xs font-semibold mb-1">{member.role}</p>
                  <p className="text-white/40 text-xs mb-3">{member.dept}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.slice(0, 2).map(sp => (
                      <span key={sp} className="text-xs bg-crimson-700/40 text-crimson-300 px-2 py-0.5 rounded-full">
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* License note */}
        <div className={`mt-8 text-center transition-all duration-700 delay-500 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <p className="text-white/40 text-xs mb-6">
            ✅ All clinical team members are licensed by the Texas State Board of Dental Examiners.{' '}
            <a href="https://tsbde.texas.gov" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">
              Verify at tsbde.texas.gov
            </a>
          </p>
          <Link to="/team" className="btn-gold">
            Meet Our Full Team
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

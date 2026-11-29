import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { team } from '../../data/practice';

export default function TeamPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="bg-warm section overflow-hidden" ref={ref}>
      <div className="wrap">

        {/* Header */}
        <div className={`mb-14 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="sans-label text-crimson-700 mb-3 block">The People Behind Your Smile</span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-fredoka text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight">
              Meet Our<br /><span className="italic text-crimson-700">Team.</span>
            </h2>
            <Link to="/team" className="btn-outline self-start sm:self-auto inline-flex text-sm shrink-0">
              Full Team <ArrowRight size={14} />
            </Link>
          </div>
          <div className="accent-line mt-5" />
        </div>

        {/* ── HORIZONTAL SCROLL CARDS ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <div key={member.id}
              className={`group ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 80}ms` }}>

              {/* Photo with strong frame */}
              <div className="relative overflow-hidden mb-4">
                <img src={member.photo} alt={member.photoAlt}
                  className="w-full h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy" />
                {/* Bottom overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-ink/60 to-transparent" />
                {/* Department chip */}
                <div className="absolute bottom-3 left-3 bg-crimson-700 text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
                  {member.dept.split('&')[0].trim()}
                </div>
              </div>

              {/* Info */}
              <h3 className="font-fredoka font-bold text-ink text-lg leading-tight">{member.name}</h3>
              <p className="text-crimson-700 text-xs font-bold uppercase tracking-wider mt-0.5 mb-2">{member.role}</p>
              <p className="text-gray-400 text-xs mb-3">{member.credentials}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-1.5">
                {member.specialties.map(s => (
                  <span key={s} className="text-[10px] bg-white border border-gray-200 text-gray-600 px-2 py-0.5 font-medium">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* License notice */}
        <div className={`mt-10 border-l-4 border-gold-500 bg-gold-50 px-6 py-4 flex items-start gap-3 ${inView ? 'animate-fade-up delay-400' : 'opacity-0'}`}>
          <ShieldCheck size={18} className="text-gold-600 shrink-0 mt-0.5" />
          <p className="text-sm text-gray-700">
            <strong className="text-ink">All dental professionals are licensed by the Texas State Board of Dental Examiners.</strong>{' '}
            Verify any license at{' '}
            <a href="https://www.tsbde.texas.gov" target="_blank" rel="noopener noreferrer" className="text-crimson-700 font-semibold hover:underline">
              tsbde.texas.gov
            </a>.{' '}
            All license numbers are available on request.{' '}
            <span className="text-gray-400">[PLACEHOLDER: Replace names and credentials with verified information before launch]</span>
          </p>
        </div>
      </div>
    </section>
  );
}

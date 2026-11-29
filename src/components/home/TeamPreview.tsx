import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { team } from '../../data/practice';

export default function TeamPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="section bg-dark-gradient relative overflow-hidden" ref={ref}>
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{backgroundImage:'radial-gradient(circle, #d97706 1px, transparent 1px)', backgroundSize:'30px 30px'}}
        aria-hidden="true"/>

      <div className="wrap relative z-10">
        {/* Header */}
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 ${inView?'animate-slide-up':'opacity-0'}`}>
          <div>
            <span className="tag-gold mb-3">The People Behind Your Smile</span>
            <h2 className="display-lg text-cream mt-2">
              Meet Our<br/>
              <span className="text-gold-mid">Incredible Team.</span>
            </h2>
          </div>
          <Link to="/team" className="btn-gold inline-flex shrink-0 self-start sm:self-auto">
            Full Team <ArrowRight size={14}/>
          </Link>
        </div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <div key={member.id}
              className={`group relative ${inView?'animate-scale-in':'opacity-0'}`}
              style={{animationDelay:`${i*90}ms`}}>

              {/* Photo — rounded corners, hover zoom */}
              <div className="relative overflow-hidden rounded-4xl mb-4">
                <img src={member.photo} alt={member.photoAlt}
                  className="w-full h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"/>
                {/* Color overlay on hover */}
                <div className="absolute inset-0 bg-red opacity-0 group-hover:opacity-20 transition-opacity duration-500"/>
                {/* Dept pill — bottom */}
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0
                                transition-transform duration-400 p-4">
                  <span className="tag-gold text-[10px]">{member.dept.split(' ')[0]}</span>
                </div>
              </div>

              {/* Info */}
              <h3 className="font-extrabold text-cream text-base leading-tight">{member.name}</h3>
              <p className="text-gold-mid text-xs font-bold uppercase tracking-wider mt-0.5 mb-1.5">{member.role}</p>
              <p className="text-cream/40 text-xs mb-3">{member.credentials}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-1.5">
                {member.specialties.map(s => (
                  <span key={s} className="text-[10px] border border-cream/15 text-cream/50 px-2.5 py-1 rounded-pill font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* License notice */}
        <div className={`mt-12 bg-white/5 border border-white/10 rounded-3xl px-6 py-4 flex items-start gap-3 ${inView?'animate-slide-up delay-500':'opacity-0'}`}>
          <ShieldCheck size={18} className="text-gold-mid shrink-0 mt-0.5"/>
          <p className="text-cream/50 text-sm">
            All dental professionals are licensed by the{' '}
            <strong className="text-cream/80">Texas State Board of Dental Examiners (TSBDE)</strong>.
            Verify at{' '}
            <a href="https://www.tsbde.texas.gov" target="_blank" rel="noopener noreferrer"
               className="text-gold-mid hover:underline">tsbde.texas.gov</a>.{' '}
            <span className="text-cream/30">[PLACEHOLDER: Replace with verified credentials before launch]</span>
          </p>
        </div>
      </div>
    </section>
  );
}

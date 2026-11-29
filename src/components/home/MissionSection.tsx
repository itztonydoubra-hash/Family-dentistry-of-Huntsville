import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { practice } from '../../data/practice';

const valueIcons: Record<string, string> = {
  'Family-Centered Care':     '👨‍👩‍👧‍👦',
  'Clinical Excellence':      '🏆',
  'Comfort & Convenience':    '🛋️',
  'Individualized Treatment': '🎯',
  'Lasting Relationships':    '🤝',
  'Community First':          '🏡',
};

export function MissionSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-warm" aria-labelledby="mission-heading" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className={`relative transition-all duration-700 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="rounded-3xl overflow-hidden shadow-card-lg aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=800&h=600&fit=crop&q=85"
                alt="Family Dentistry of Huntsville practice interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Stats badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-card-lg p-5 glass-warm">
              <div className="flex gap-6 text-center">
                <div>
                  <div className="text-2xl font-extrabold text-crimson-700">5.0</div>
                  <div className="text-xs text-gray-500 font-medium">Star Rating</div>
                </div>
                <div className="w-px bg-gray-100" />
                <div>
                  <div className="text-2xl font-extrabold text-crimson-700">TX</div>
                  <div className="text-xs text-gray-500 font-medium">Licensed</div>
                </div>
                <div className="w-px bg-gray-100" />
                <div>
                  <div className="text-2xl font-extrabold text-gold-500">∞</div>
                  <div className="text-xs text-gray-500 font-medium">Dedication</div>
                </div>
              </div>
            </div>
            {/* Floating decoration */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-crimson-100 flex items-center justify-center text-3xl shadow-crimson animate-float">
              🦷
            </div>
          </div>

          {/* Content */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
            <div className="pill bg-crimson-100 text-crimson-700 mb-5">Our Mission</div>
            <h2 id="mission-heading" className="display-md text-charcoal mb-5">
              Quality Dentistry in a Caring, Comfortable Environment
            </h2>
            <div className="divider-gold mb-6" />
            <p className="body-lg text-gray-600 mb-6 leading-loose">
              {practice.mission}
            </p>
            <Link to="/about" className="btn-crimson">
              About Our Practice
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>

        {/* Values grid */}
        <div className="mt-8">
          <div className="text-center mb-10">
            <h3 className="display-md text-charcoal mb-3">Our Core Values</h3>
            <p className="body-md max-w-xl mx-auto">The principles that guide everything we do at Family Dentistry of Huntsville.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practice.values.map((v, i) => (
              <div
                key={v.title}
                className={`card p-6 transition-all duration-700 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl mb-3">{valueIcons[v.title] ?? '✨'}</div>
                <h4 className="font-bold text-charcoal mb-2">{v.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

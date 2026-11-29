import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { practice } from '../data/practice';

const valueIcons: Record<string, string> = {
  'Family-Centered Care':     '👨‍👩‍👧‍👦',
  'Clinical Excellence':      '🏆',
  'Comfort & Convenience':    '🛋️',
  'Individualized Treatment': '🎯',
  'Lasting Relationships':    '🤝',
  'Community First':          '🏡',
};

const photos = [
  { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=640&h=480&fit=crop&q=85', alt: 'Dental office reception' },
  { src: 'https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=640&h=480&fit=crop&q=85', alt: 'Treatment room' },
  { src: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=640&h=480&fit=crop&q=85', alt: 'Dental equipment' },
];

export default function AboutPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">About Us</div>
          <h1 className="display-lg text-white mb-4">About Our Practice</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            {practice.tagline}. Proudly serving Huntsville, TX with compassionate, comprehensive dental care.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section bg-warm" ref={ref}>
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className={`transition-all duration-700 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
              <div className="pill bg-crimson-100 text-crimson-700 mb-5">Our Mission</div>
              <h2 className="display-md text-charcoal mb-5">Who We Are</h2>
              <div className="divider-gold mb-6" />
              <p className="body-lg text-gray-600 leading-loose mb-8">{practice.mission}</p>
              <Link to="/contact" className="btn-crimson">Book a Visit</Link>
            </div>
            <div className={`relative transition-all duration-700 delay-200 ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
              <img
                src="https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&h=600&fit=crop&q=85"
                alt="Family Dentistry of Huntsville team"
                className="rounded-3xl shadow-card-lg w-full h-[400px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-5 -right-5 bg-gold-500 text-white rounded-2xl px-6 py-4 shadow-gold animate-float">
                <div className="font-extrabold text-2xl">5.0 ★</div>
                <div className="text-xs text-white/80">Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="pill bg-gold-100 text-gold-700 mb-4">Our Values</div>
            <h2 className="display-md text-charcoal mb-3">What We Stand For</h2>
            <div className="divider-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practice.values.map((v, i) => (
              <div key={v.title} className="card p-7" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-4xl mb-4">{valueIcons[v.title] ?? '✨'}</div>
                <h3 className="font-bold text-charcoal text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice photos */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="text-center mb-12">
            <h2 className="display-md text-charcoal mb-3">Our Practice</h2>
            <p className="body-md max-w-xl mx-auto">A modern, welcoming environment designed with your comfort in mind.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {photos.map((p) => (
              <div key={p.src} className="rounded-2xl overflow-hidden shadow-card aspect-[4/3]">
                <img src={p.src} alt={p.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient care approach */}
      <section className="section bg-white">
        <div className="wrap-md text-center">
          <div className="pill bg-crimson-100 text-crimson-700 mb-5">Our Approach</div>
          <h2 className="display-md text-charcoal mb-5">Your Comfort Is Our Priority</h2>
          <div className="divider-gold mx-auto mb-8" />
          <p className="body-lg max-w-2xl mx-auto mb-6">
            We understand that visiting the dentist can be stressful for some patients. That's why we've designed every aspect of our practice — from our welcoming reception area to our gentle clinical approach — to make you feel comfortable and at ease.
          </p>
          <p className="body-md max-w-2xl mx-auto mb-10">
            We take time to listen to your concerns, explain all procedures clearly, and ensure you have full informed consent before beginning any treatment. Sedation options are available for anxious patients.
          </p>
          <Link to="/contact" className="btn-crimson">Book Your Visit</Link>
        </div>
      </section>
    </main>
  );
}

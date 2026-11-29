import { useState } from 'react';
import { Link } from 'react-router-dom';
import { practice } from '../data/practice';
import { services } from '../data/services';

interface ContactForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  consent: boolean;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    name: '', phone: '', email: '', service: '', message: '', consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? target.checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-gold opacity-20 pointer-events-none" />
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/20 text-white mb-5">Get In Touch</div>
          <h1 className="display-lg text-white mb-4">Contact Us</h1>
          <div className="divider-gold mx-auto mb-5" />
          <p className="body-lg text-white/70 max-w-2xl mx-auto">
            We'd love to hear from you! Call, text, email, or fill out the form and we'll be in touch within one business day.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="section bg-warm">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {/* Call */}
            <a href={`tel:${practice.contact.phoneRaw}`} className="card p-7 text-center group hover:shadow-crimson transition-all">
              <div className="w-14 h-14 rounded-full bg-crimson-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-crimson-700 transition-colors">
                <svg className="w-7 h-7 text-crimson-700 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
              </div>
              <h3 className="font-bold text-charcoal mb-1">Call Us</h3>
              <p className="text-crimson-700 font-semibold text-sm">{practice.contact.phone}</p>
              <p className="text-gray-400 text-xs mt-1">Mon–Fri during office hours</p>
            </a>

            {/* Email */}
            <div className="card p-7 text-center">
              <div className="w-14 h-14 rounded-full bg-gold-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-gold-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
              </div>
              <h3 className="font-bold text-charcoal mb-1">Email Us</h3>
              <p className="text-gold-600 font-semibold text-sm break-all">{practice.contact.email}</p>
              <p className="text-gray-400 text-xs mt-1">[PLACEHOLDER: Insert actual practice email before launch]</p>
            </div>

            {/* Text */}
            <a href={`sms:${practice.contact.sms}`} className="card p-7 text-center group hover:shadow-gold transition-all">
              <div className="w-14 h-14 rounded-full bg-crimson-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-crimson-700 transition-colors">
                <svg className="w-7 h-7 text-crimson-700 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/></svg>
              </div>
              <h3 className="font-bold text-charcoal mb-1">Text / SMS</h3>
              <p className="text-crimson-700 font-semibold text-sm">{practice.contact.sms}</p>
              <p className="text-gray-400 text-xs mt-1">Text for quick questions</p>
            </a>
          </div>

          {/* Contact form + Hours/Map */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact form */}
            <div className="card p-8">
              <h2 className="font-extrabold text-charcoal text-xl mb-2">Send Us a Message</h2>
              <p className="text-gray-500 text-sm mb-6">We'll respond within one business day.</p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <h3 className="font-bold text-charcoal text-lg mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm mb-4">Thank you for reaching out. We'll be in touch soon.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-crimson !py-2.5 text-sm">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5" htmlFor="contact-name">Full Name *</label>
                      <input id="contact-name" name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Your name" className="field" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5" htmlFor="contact-phone">Phone *</label>
                      <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="(936) XXX-XXXX" className="field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" htmlFor="contact-email">Email *</label>
                    <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="field" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" htmlFor="contact-service">Service of Interest</label>
                    <select id="contact-service" name="service" value={form.service} onChange={handleChange} className="field">
                      <option value="">Select a service (optional)...</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.emoji} {s.name}</option>)}
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5" htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="How can we help you?"
                      className="field resize-none"
                    />
                  </div>
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleChange}
                        required
                        className="mt-1 accent-crimson-700"
                      />
                      <span className="text-xs text-gray-500 leading-relaxed">
                        I consent to being contacted by Family Dentistry of Huntsville regarding my inquiry. I understand that this form is for general inquiries and not for sharing health information. <Link to="/privacy-policy" className="text-crimson-700 underline">Privacy Policy</Link>
                      </span>
                    </label>
                  </div>
                  <button type="submit" className="btn-crimson w-full">Send Message</button>
                  <p className="text-xs text-gray-400 text-center">
                    🔒 HIPAA Notice: Please do not share sensitive health information through this contact form. For health-related communications, please call us directly.
                  </p>
                </form>
              )}
            </div>

            {/* Hours + Map */}
            <div className="space-y-6">
              {/* Hours */}
              <div className="card p-7">
                <h3 className="font-bold text-charcoal mb-5">Office Hours</h3>
                <table className="w-full">
                  <tbody>
                    {practice.hours.map(h => (
                      <tr key={h.day} className="border-b border-gray-50 last:border-0">
                        <td className="py-2.5 font-semibold text-sm text-charcoal">{h.day}</td>
                        <td className={`py-2.5 text-sm text-right font-medium ${h.open ? 'text-crimson-700' : 'text-gray-400'}`}>
                          {h.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Address */}
              <div className="card p-7">
                <h3 className="font-bold text-charcoal mb-3">Our Location</h3>
                <a
                  href={practice.address.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-crimson-700 hover:text-crimson-800 transition-colors mb-4"
                >
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                  <span className="text-sm font-medium">{practice.address.full}</span>
                </a>

                {/* Map placeholder */}
                <div className="rounded-xl overflow-hidden bg-gray-100 h-48 flex items-center justify-center">
                  <a
                    href={practice.address.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-crimson text-sm"
                  >
                    View on Google Maps →
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  [PLACEHOLDER: Embed actual Google Maps iframe with practice address before launch]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

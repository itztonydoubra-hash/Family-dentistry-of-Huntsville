import { Link } from 'react-router-dom';
import { practice } from '../data/practice';

export default function AccessibilityPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-20">
        <div className="wrap text-center">
          <h1 className="display-lg text-white mb-3">Accessibility Statement</h1>
          <div className="divider-gold mx-auto mb-4" />
          <p className="text-white/70 text-sm">[PLACEHOLDER: Insert date before launch]</p>
        </div>
      </section>

      <section className="section bg-warm">
        <div className="wrap-sm">
          <div className="space-y-8">

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Our Commitment to Accessibility</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {practice.name} is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.
              </p>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Conformance Status</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                [PLACEHOLDER: Describe your current WCAG 2.1 conformance level — e.g., "partially conformant with WCAG 2.1 Level AA"]
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA. We have implemented the following features:
              </p>
              <ul className="mt-4 space-y-2 text-gray-600 text-sm">
                {[
                  'Semantic HTML structure',
                  'Skip navigation link',
                  'Descriptive alt text on images',
                  'ARIA labels on interactive elements',
                  'Focus-visible outlines on all interactive elements',
                  'Keyboard-navigable menus and forms',
                  'Sufficient color contrast ratios',
                  'Responsive design for all screen sizes',
                ].map(item => (
                  <li key={item} className="flex gap-2">
                    <svg className="w-4 h-4 text-crimson-700 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Known Limitations</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                [PLACEHOLDER: List any known accessibility limitations and planned remediation timelines. Example: "Some older PDF documents may not be fully accessible. We are working to remediate these."]
              </p>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Office Physical Accessibility</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Our physical office is designed to be accessible to patients with disabilities. [PLACEHOLDER: Confirm and describe specific accessibility features such as:]
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                {[
                  '[PLACEHOLDER: Wheelchair accessible entrance]',
                  '[PLACEHOLDER: Accessible parking spaces]',
                  '[PLACEHOLDER: Accessible restrooms]',
                  '[PLACEHOLDER: Accessible treatment chairs]',
                ].map(item => (
                  <li key={item} className="flex gap-2">
                    <span className="text-gold-500 font-bold flex-shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Feedback and Contact</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We welcome your feedback on the accessibility of our website or office. If you encounter accessibility barriers or require information in an alternative format, please contact us:
              </p>
              <div className="bg-crimson-50 rounded-xl p-5 text-sm text-gray-600 space-y-1">
                <p><strong>Phone:</strong> {practice.contact.phone}</p>
                <p><strong>Email:</strong> {practice.contact.email}</p>
                <p><strong>Address:</strong> {practice.address.full}</p>
              </div>
              <p className="text-gray-500 text-xs mt-3">
                We aim to respond to accessibility feedback within 2 business days.
              </p>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Assessment Approach</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                [PLACEHOLDER: Describe how you assess accessibility — e.g., self-evaluation, third-party audit, assistive technology testing. Example: "We assessed the accessibility of this website by self-evaluation using automated testing tools and manual testing with keyboard navigation and screen reader software."]
              </p>
            </div>

          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="btn-crimson">Contact Us With Feedback</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

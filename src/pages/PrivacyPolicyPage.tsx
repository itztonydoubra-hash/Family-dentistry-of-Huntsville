import { practice } from '../data/practice';

export default function PrivacyPolicyPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-20">
        <div className="wrap text-center">
          <h1 className="display-lg text-white mb-3">Privacy Policy</h1>
          <div className="divider-gold mx-auto mb-4" />
          <p className="text-white/70 text-sm">Last updated: [PLACEHOLDER: Insert date before launch]</p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-gold-50 border-b border-gold-200">
        <div className="wrap py-4">
          <p className="text-gold-800 text-sm text-center font-semibold">
            ⚠️ This is a template Privacy Policy. It must be reviewed and approved by a qualified HIPAA privacy attorney before this website is launched. Do not use as-is in production.
          </p>
        </div>
      </div>

      <section className="section bg-warm">
        <div className="wrap-sm">
          <article className="prose prose-sm max-w-none space-y-10">

            {/* Section 1 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">1. Who We Are</h2>
              <p className="text-gray-600 leading-relaxed">
                {practice.name} ("{'{'}practice.name{'}'}") is a dental practice located in {practice.address.city}, {practice.address.state}. We are committed to protecting the privacy and security of your personal and health information.
                Contact: {practice.contact.phone} | {practice.contact.email} | {practice.address.full}
              </p>
            </div>

            {/* Section 2 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">2. Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We may collect the following types of information:</p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> <span><strong>Contact information:</strong> Name, phone number, email address, mailing address</span></li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> <span><strong>Health information (PHI):</strong> Medical and dental history, treatment records (collected in-person only, not via website)</span></li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> <span><strong>Website usage data:</strong> IP address, browser type, pages visited (via cookies)</span></li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> <span><strong>Appointment requests:</strong> Service preference, preferred dates, patient type</span></li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">3. How We Use Your Information</h2>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> To schedule and confirm appointments</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> To provide dental care and treatment</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> To process insurance claims and billing</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> To communicate about your care</li>
                <li className="flex gap-2"><span className="text-crimson-700 font-bold mt-0.5">•</span> To improve our website and services</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">4. HIPAA Compliance</h2>
              <p className="text-gray-600 leading-relaxed">
                We are a HIPAA-covered entity. Your Protected Health Information (PHI) is handled in compliance with the Health Insurance Portability and Accountability Act of 1996 (HIPAA) and all applicable regulations. For full details about how we handle your health information, please see our{' '}
                <a href="/hipaa-notice" className="text-crimson-700 font-semibold underline">HIPAA Notice of Privacy Practices</a>.
              </p>
            </div>

            {/* Section 5 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">5. Data Security</h2>
              <p className="text-gray-600 leading-relaxed">
                We implement appropriate administrative, technical, and physical safeguards to protect your personal information. However, no internet transmission is 100% secure. We encourage you to contact us by phone for sensitive health matters rather than using web forms.
              </p>
            </div>

            {/* Section 6 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">6. Third Parties</h2>
              <p className="text-gray-600 leading-relaxed">
                We do not sell your personal information. We may share information with [PLACEHOLDER: list any third-party service providers such as appointment scheduling software, email services, etc.] solely to provide our services. All third parties are contractually bound to protect your information.
              </p>
            </div>

            {/* Section 7 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">7. Your Rights</h2>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex gap-2"><span className="text-gold-500 font-bold mt-0.5">•</span> Right to access your personal data</li>
                <li className="flex gap-2"><span className="text-gold-500 font-bold mt-0.5">•</span> Right to correct inaccurate data</li>
                <li className="flex gap-2"><span className="text-gold-500 font-bold mt-0.5">•</span> Right to request deletion (where applicable by law)</li>
                <li className="flex gap-2"><span className="text-gold-500 font-bold mt-0.5">•</span> Right to restrict processing</li>
                <li className="flex gap-2"><span className="text-gold-500 font-bold mt-0.5">•</span> Rights under HIPAA regarding your health records</li>
              </ul>
            </div>

            {/* Section 8 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">8. Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website uses cookies to improve functionality and analyze usage. [PLACEHOLDER: Describe specific cookies used. If using Google Analytics or similar tools, disclose here.] You can control cookie settings through your browser preferences.
              </p>
            </div>

            {/* Section 9 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">9. Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have questions about this Privacy Policy or our data practices, please contact our Privacy Officer at:<br/><br/>
                {practice.name}<br/>
                {practice.address.full}<br/>
                Phone: {practice.contact.phone}<br/>
                Email: {practice.contact.email}
              </p>
            </div>

            {/* Section 10 */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">10. Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. Continued use of our website after changes constitutes acceptance of the revised policy.
              </p>
            </div>

          </article>
        </div>
      </section>
    </main>
  );
}

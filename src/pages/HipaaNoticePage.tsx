import { practice } from '../data/practice';

export default function HipaaNoticePage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="bg-crimson-section py-20">
        <div className="wrap text-center">
          <h1 className="display-lg text-white mb-3">HIPAA Notice of Privacy Practices</h1>
          <div className="divider-gold mx-auto mb-4" />
          <p className="text-white/70 text-sm">Effective Date: [PLACEHOLDER: Insert effective date]</p>
        </div>
      </section>

      {/* Attorney disclaimer */}
      <div className="bg-crimson-50 border-b border-crimson-200">
        <div className="wrap py-5">
          <div className="max-w-3xl mx-auto flex gap-3">
            <span className="text-2xl flex-shrink-0">⚖️</span>
            <div>
              <p className="text-crimson-800 text-sm font-bold mb-1">Legal Review Required</p>
              <p className="text-crimson-700 text-sm leading-relaxed">
                This HIPAA Notice of Privacy Practices is a template only. It MUST be reviewed and customized by a qualified healthcare attorney before this website is published to ensure it accurately reflects your practice's actual privacy practices and complies with current HIPAA regulations. Using an inaccurate HIPAA Notice is a compliance violation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="section bg-warm">
        <div className="wrap-sm">
          <article className="space-y-8">

            <div className="card p-8">
              <h2 className="text-xl font-bold text-crimson-700 mb-4">THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY.</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {practice.name} is required by law to maintain the privacy of Protected Health Information (PHI) and to provide patients with this Notice of our legal duties and privacy practices with respect to PHI. We are required to abide by the terms of this Notice as currently in effect.
              </p>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-5">Uses and Disclosures of Your Health Information</h2>
              <div className="space-y-5">
                <div>
                  <h3 className="font-bold text-charcoal text-sm mb-2">Treatment</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">We may use and disclose your PHI to provide, coordinate, or manage your dental care and related services. For example, we may disclose your PHI to a specialist dentist, oral surgeon, or other healthcare provider to coordinate your care.</p>
                </div>
                <div>
                  <h3 className="font-bold text-charcoal text-sm mb-2">Payment</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">We may use and disclose your PHI so that we can receive payment for the treatment we provide. For example, we may submit your PHI to your dental insurance company to obtain payment for treatment.</p>
                </div>
                <div>
                  <h3 className="font-bold text-charcoal text-sm mb-2">Healthcare Operations</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">We may use and disclose your PHI for our healthcare operations such as quality assessment, training, auditing, compliance, and business planning activities.</p>
                </div>
              </div>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-5">Your Rights Regarding Your Health Information</h2>
              <div className="space-y-4 text-gray-600 text-sm">
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to Inspect and Copy:</strong> You have the right to inspect and copy your PHI maintained in our records. Submit your request in writing to our office.</div>
                </div>
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to Amend:</strong> You may request amendments to your PHI if you believe it is incorrect or incomplete.</div>
                </div>
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to Accounting of Disclosures:</strong> You have the right to request an accounting of disclosures of your PHI made in the past six years, with certain exceptions.</div>
                </div>
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to Request Restrictions:</strong> You may request restrictions on how we use or disclose your PHI for treatment, payment, or operations, though we are not required to agree to your request.</div>
                </div>
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to Confidential Communications:</strong> You may request that we contact you at a specific phone number or address.</div>
                </div>
                <div className="flex gap-3">
                  <span className="text-crimson-700 font-bold flex-shrink-0">►</span>
                  <div><strong className="text-charcoal">Right to a Paper Copy of This Notice:</strong> You have the right to request a paper copy of this notice at any time. Contact our office.</div>
                </div>
              </div>
            </div>

            <div className="card p-8">
              <h2 className="text-xl font-bold text-charcoal mb-5">Our Duties</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                We are required by law to maintain the privacy of your PHI, to provide this Notice of our legal duties and privacy practices, and to notify you following a breach of unsecured PHI. We reserve the right to change the terms of this Notice at any time, and to make any changes effective for all PHI we maintain. The new Notice will be posted in our office and on our website.
              </p>
            </div>

            <div className="card p-8 border-l-4 border-crimson-700">
              <h2 className="text-xl font-bold text-charcoal mb-4">How to File a Complaint</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                If you believe your privacy rights have been violated, you may file a complaint with our office or with the U.S. Department of Health and Human Services (HHS). To file with HHS, visit: <a href="https://www.hhs.gov/ocr/privacy/hipaa/complaints/" target="_blank" rel="noopener noreferrer" className="text-crimson-700 underline">hhs.gov/ocr</a>.
                You will not be retaliated against for filing a complaint.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong>To contact our Privacy Officer:</strong><br/>
                {practice.name}<br/>
                {practice.address.full}<br/>
                Phone: {practice.contact.phone}<br/>
                Email: {practice.contact.email}
              </p>
            </div>

            <div className="card p-8 bg-gold-50 border border-gold-200">
              <h2 className="text-xl font-bold text-gold-800 mb-3">⚠️ Template Disclaimer</h2>
              <p className="text-gold-700 text-sm leading-relaxed">
                This HIPAA Notice of Privacy Practices is a template provided as a starting point only. It does not constitute legal advice. Before publishing this website, this notice must be reviewed and customized by a qualified healthcare attorney to accurately reflect {practice.name}'s specific practices, applicable state laws, and current HIPAA regulations. The practice is solely responsible for HIPAA compliance.
              </p>
            </div>

          </article>
        </div>
      </section>
    </main>
  );
}

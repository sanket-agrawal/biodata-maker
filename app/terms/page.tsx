import React from 'react';

export const metadata = {
  title: 'Terms & Conditions - Biodata Maker',
  description: 'Terms and Conditions for Biodata Maker website and services.',
};

const TermsAndConditions = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-orange-700 mb-2">Terms &amp; Conditions</h1>
      <p className="text-sm text-gray-500 mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">1. Acceptance of Terms</h2>
          <p>
            By using Biodata Maker, you agree to these Terms &amp; Conditions and our Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">2. Personal Use License</h2>
          <p>
            You may use our free and unlocked premium templates to create, customize, print, and share marriage biodatas for personal or family use. Reselling, redistributing, or scraping template designs for commercial products is prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">3. User Responsibilities</h2>
          <p>
            You are solely responsible for the accuracy and appropriateness of the information and photographs you include in your biodata. Biodata Maker is a document design tool and is not a matchmaking or matrimonial verification service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">4. Payments &amp; Access</h2>
          <p>
            Premium templates require a one-time payment per design via Razorpay. Once unlocked, your browser retains download access for 30 days so you can fix typos or re-export in PDF, PNG, or JPG formats.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">5. Contact</h2>
          <p>
            For questions about these terms, contact us at{' '}
            <a
              href="mailto:support@biodatamaker.app"
              className="text-orange-600 hover:text-orange-800 underline"
            >
              support@biodatamaker.app
            </a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;

import React from 'react';

export const metadata = {
  title: 'Privacy Policy - Biodata Maker',
  description: 'Privacy Policy for Biodata Maker website and biodata creation tool.',
};

const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-orange-700 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">1. Your Biodata Information Stays Private</h2>
          <p>
            All personal details, family information, contact numbers, and photographs you enter into Biodata Maker are processed locally in your browser (including optional local draft auto-save in your browser&apos;s storage) to render your preview and export your PDF or image files. We do not publish, sell, or share your personal biodata details with third-party advertisers or matchmaking sites.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">2. Payment &amp; Analytics Metadata</h2>
          <p>
            When you unlock a premium template, payments are processed securely through Razorpay. We store non-personal usage analytics (such as template selection and language preference) and Razorpay order/payment reference IDs solely for payment verification, fraud prevention, and customer support.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">3. Clearing Your Data</h2>
          <p>
            You can clear your saved draft anytime using the &ldquo;Reset&rdquo; button in the editor or by clearing your browser&apos;s site data. For any privacy or payment-record deletion inquiries, email us directly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">4. Contact</h2>
          <p>
            For privacy questions or data requests, contact us at{' '}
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

export default PrivacyPolicy;

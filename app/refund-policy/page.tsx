import React from 'react';

export const metadata = {
  title: 'Refund Policy - Biodata Maker',
  description: '7-Day Money-Back Guarantee & Refund Policy for Biodata Maker.',
};

const RefundPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-orange-700 mb-2">Refund Policy</h1>
      <p className="text-sm text-gray-500 mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">7-Day Satisfaction Guarantee</h2>
          <div className="border-l-4 border-emerald-500 bg-emerald-50 p-4 rounded-r-md">
            <p className="text-emerald-900">
              We stand behind the quality of our premium templates. If you face any technical issue with your download or are unsatisfied with a premium template purchase, you may request a full refund within 7 days of payment.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">How to Request a Refund</h2>
          <p>
            Email us at{' '}
            <a
              href="mailto:support@biodatamaker.app"
              className="text-orange-600 hover:text-orange-800 underline"
            >
              support@biodatamaker.app
            </a>{' '}
            within 7 days of purchase with your Razorpay Payment ID (e.g., <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">pay_...</code>) and a brief note on what went wrong.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">Processing Timeline</h2>
          <p>
            Approved refunds are initiated to your original payment method via Razorpay within 24 hours and typically reflect in your bank/UPI account within 5–7 business days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-orange-700 mb-3">Duplicate Payments</h2>
          <p>
            If you were accidentally charged twice for the same template, both duplicate charges are automatically eligible for a 100% immediate refund upon verification.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;

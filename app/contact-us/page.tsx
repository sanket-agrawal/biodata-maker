import { Mail, Clock, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us - Biodata Maker',
  description: 'Get support for downloads, template customization, or refund requests at Biodata Maker.',
};

export default function ContactUsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div>
        <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wider">
          Customer Support
        </span>
        <h1 className="text-3xl font-extrabold text-[#8B4513] mt-3 mb-3">Contact Us</h1>
        <p className="text-gray-600 leading-relaxed">
          Need help with a template, payment verification, or a refund request under our 7-day guarantee? Reach out directly and we will respond promptly.
        </p>
      </div>

      <div className="bg-white border border-orange-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Email Support</h2>
            <p className="text-sm text-gray-600 mt-1">
              Write to us anytime at{' '}
              <a
                href="mailto:support@biodatamaker.app"
                className="text-orange-600 font-semibold hover:underline"
              >
                support@biodatamaker.app
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Response Time</h2>
            <p className="text-sm text-gray-600 mt-1">
              Most inquiries and refund requests are resolved within 24 hours (Monday–Saturday, 10 AM – 7 PM IST).
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Payment Support Tip</h2>
            <p className="text-sm text-gray-600 mt-1">
              If contacting us about an unlocked template or refund, please include your Razorpay Payment ID (e.g., <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">pay_...</code>) for fastest assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

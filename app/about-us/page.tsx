import Link from 'next/link';
import { Sparkles, ShieldCheck, Palette, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us - Biodata Maker',
  description: 'Learn about Biodata Maker — helping Indian families craft dignified, print-ready marriage biodatas online.',
};

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div>
        <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wider">
          About Biodata Maker
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#8B4513] mt-3 mb-4">
          Crafted for First Impressions That Matter
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed">
          Biodata Maker was built to replace cluttered Word documents and dated formatting with designer-crafted, culturally respectful marriage biodata templates that families feel proud to share.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-orange-50/70 border border-orange-100 rounded-2xl p-6 space-y-2">
          <Palette className="w-7 h-7 text-orange-600" />
          <h2 className="font-bold text-gray-900 text-lg">Heritage &amp; Modern Designs</h2>
          <p className="text-sm text-gray-600">
            From royal gold filigree frames to clean minimalist editorial layouts tailored for every community.
          </p>
        </div>
        <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-6 space-y-2">
          <ShieldCheck className="w-7 h-7 text-emerald-600" />
          <h2 className="font-bold text-gray-900 text-lg">Privacy-First Architecture</h2>
          <p className="text-sm text-gray-600">
            Your personal, family, and contact details stay directly in your browser. We never sell or publish user profiles.
          </p>
        </div>
        <div className="bg-amber-50/70 border border-amber-100 rounded-2xl p-6 space-y-2">
          <Sparkles className="w-7 h-7 text-amber-600" />
          <h2 className="font-bold text-gray-900 text-lg">Instant HD Exports</h2>
          <p className="text-sm text-gray-600">
            Export print-ready A4 PDFs and WhatsApp-sharp PNG/JPG files in seconds with zero technical skills.
          </p>
        </div>
      </div>

      <div className="pt-2">
        <Link
          href="/templates"
          className="inline-flex items-center gap-2 bg-[#C05621] hover:bg-[#9C4215] text-white font-bold px-6 py-3 rounded-xl shadow transition"
        >
          <span>Explore All Templates</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

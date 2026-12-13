import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Crown, ShieldCheck, Sparkles } from 'lucide-react';
import { templates } from '@/app/data/templates';
import { sampleCandidates } from '@/app/data/sampleCandidates';
import GenericTemplate from '@/app/components/templates/GenericTemplate';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function PreviewPage({ params }: PageProps) {
  const { id } = await params;
  const template = templates.find((t) => t.id === Number(id));

  if (!template) notFound();

  const candidateData = sampleCandidates[template.id % sampleCandidates.length] || sampleCandidates[0];
  const discount =
    template.originalPrice && template.price
      ? Math.round(((template.originalPrice - template.price) / template.originalPrice) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/60 via-white to-white py-12 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        {/* Real A4 Document Preview */}
        <div className="lg:col-span-7 bg-gray-100 rounded-2xl border border-gray-200 p-4 sm:p-6 flex justify-center overflow-hidden">
          <div className="w-[340px] sm:w-[480px] aspect-[794/1123] relative overflow-hidden rounded-xl shadow-2xl bg-white">
            <div className="origin-top-left transform scale-[0.428] sm:scale-[0.604] w-[794px]">
              <GenericTemplate data={candidateData} config={template.config} />
            </div>
          </div>
        </div>

        {/* Template Details & CTA */}
        <div className="lg:col-span-5 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-orange-100 shadow-sm">
          <div className="flex items-center gap-2">
            {template.free ? (
              <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" /> FREE TEMPLATE
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full">
                <Crown className="w-3.5 h-3.5" /> PREMIUM DESIGN
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                {discount}% OFF
              </span>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{template.name}</h1>
            <p className="text-gray-600 mt-2 leading-relaxed">{template.tagline}</p>
          </div>

          {!template.free && (
            <div className="flex items-baseline gap-3 bg-orange-50/70 border border-orange-100 rounded-xl p-4">
              <span className="text-3xl font-black text-orange-600">₹{template.price}</span>
              {template.originalPrice && (
                <span className="text-base text-gray-400 line-through">₹{template.originalPrice}</span>
              )}
              <span className="text-xs font-semibold text-emerald-700 ml-auto">
                One-time payment
              </span>
            </div>
          )}

          <ul className="space-y-2.5 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Print-ready A4 PDF, Vector Print, HD PNG & JPG</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Built-in photo cropper with custom frame shapes</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Supports 6 languages & unlimited custom fields</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Instant WhatsApp share summary after export</span>
            </li>
          </ul>

          <div className="pt-2 space-y-3">
            <Link
              href={`/create/${template.id}`}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-xl font-bold text-base shadow-lg shadow-orange-200 transition"
            >
              <span>Customize This Template</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/templates"
              className="block w-full text-center text-sm font-semibold text-gray-600 hover:text-orange-700 py-2"
            >
              ← Browse All {templates.length} Templates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

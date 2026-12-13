"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Crown, TrendingUp, Star, ShieldCheck, Eye } from "lucide-react";
import { templates } from "@/app/data/templates";
import { sampleCandidates } from "@/app/data/sampleCandidates";
import GenericTemplate from "../components/templates/GenericTemplate";

export default function TemplatesPage() {
  const [filter, setFilter] = useState<'all' | 'free' | 'premium'>('all');

  const freeCount = templates.filter((t) => t.free).length;
  const premiumCount = templates.filter((t) => !t.free).length;

  const filteredTemplates = templates.filter((t) => {
    if (filter === 'free') return t.free;
    if (filter === 'premium') return !t.free;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/60 via-amber-50/20 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title & Headline */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            {templates.length} HD MARRIAGE TEMPLATES
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-3">
            Choose Your Marriage Biodata Template
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Select from {freeCount} Free templates or {premiumCount} Designer Premium designs with royal filigree borders, editorial layouts, and instant print-ready PDF/WhatsApp download.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-full px-5 py-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-gray-700">
              Premium from <span className="line-through text-gray-400 font-medium">₹199</span>{' '}
              <span className="font-extrabold text-orange-600">₹49</span>
            </span>
            <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold">SALE</span>
          </div>
        </div>

        {/* Filter Tab Bar */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
              filter === 'all'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Templates ({templates.length})
          </button>
          <button
            onClick={() => setFilter('free')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
              filter === 'free'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Free Templates ({freeCount})
          </button>
          <button
            onClick={() => setFilter('premium')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
              filter === 'premium'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-200'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Premium Designs ({premiumCount})
          </button>
        </div>

        {/* Template Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredTemplates.map((template, index) => {
            const candidateData = sampleCandidates[index % sampleCandidates.length];
            const discount =
              template.originalPrice && template.price
                ? Math.round(((template.originalPrice - template.price) / template.originalPrice) * 100)
                : 0;

            return (
              <div
                key={template.id}
                className="bg-white border border-orange-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Real Document Preview Frame */}
                <div className="relative aspect-[1/1.414] bg-gray-50 overflow-hidden">
                  {/* Free / Paid Price Tag Badge */}
                  <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
                    {template.free ? (
                      <span className="bg-emerald-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> FREE
                      </span>
                    ) : (
                      <>
                        <span className="bg-amber-500 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow flex items-center gap-1">
                          <Crown className="w-3 h-3 text-yellow-200" /> ₹{template.price}
                        </span>
                        {template.originalPrice && (
                          <span className="text-[10px] text-gray-500 line-through bg-white/90 px-2 py-0.5 rounded-full text-center">
                            ₹{template.originalPrice}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {/* Discount / Featured Badge */}
                  <div className="absolute top-3 right-3 z-20 flex flex-col items-end gap-1">
                    {discount > 0 && (
                      <div className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg">
                        {discount}% OFF
                      </div>
                    )}
                    {template.badge && (
                      <div className="bg-gray-900 text-amber-300 text-[9px] font-black px-2 py-0.5 rounded-full shadow">
                        {template.badge}
                      </div>
                    )}
                  </div>

                  {/* Scaled A4 Template */}
                  <div className="absolute inset-0 flex items-start justify-center overflow-hidden pointer-events-none select-none">
                    <div className="transform scale-[0.42] origin-top w-[794px] bg-white shadow-sm">
                      <GenericTemplate data={candidateData} config={template.config} />
                    </div>
                  </div>

                  {/* Hover Overlay CTA */}
                  <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 flex flex-col items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 z-30 p-4">
                    <Link
                      href={`/create/${template.id}`}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl flex items-center gap-2 transition"
                    >
                      <span>Create Biodata</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/templates/${template.id}/preview`}
                      className="bg-white/95 hover:bg-white text-gray-900 px-4 py-1.5 rounded-lg font-semibold text-xs shadow flex items-center gap-1.5 transition"
                    >
                      <Eye className="w-3.5 h-3.5" /> Full Preview
                    </Link>
                  </div>
                </div>

                {/* Card Title & Information */}
                <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 text-base group-hover:text-orange-600 transition truncate">
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium line-clamp-1">
                      {template.tagline}
                    </p>
                  </div>

                  <Link
                    href={`/create/${template.id}`}
                    className="px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-bold rounded-lg transition border border-orange-200 shrink-0"
                  >
                    Select
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 bg-gray-50 rounded-2xl px-6 py-4 border border-gray-100">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Secure Razorpay Payments</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              <span>7-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span>4.9/5 from 2,847 reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

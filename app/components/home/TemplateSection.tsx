"use client";

import { templates } from "@/app/data/templates";
import { sampleCandidates } from "@/app/data/sampleCandidates";
import GenericTemplate from "../templates/GenericTemplate";
import Link from "next/link";
import { ArrowRight, Crown, TrendingUp } from "lucide-react";

export default function TemplateSection() {
  return (
    <section id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-gradient-to-b from-orange-50/50 via-amber-50/20 to-white">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
          Handcrafted Designs
        </span>
        <h2 className="text-3xl lg:text-4xl font-extrabold mb-3 text-gray-900 mt-3">
          Beautifully Handcrafted Marriage Biodata Templates
        </h2>
        <p className="text-gray-600 text-base">
          Choose your favorite design, add your details, and download instant print-ready PDF or HD image.
        </p>
      </div>

      {/* Grid of Realistic Full Biodata Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {templates.slice(0, 6).map((template, index) => {
          const candidateData = sampleCandidates[index % sampleCandidates.length];
          const discount = template.originalPrice && template.price 
            ? Math.round(((template.originalPrice - template.price) / template.originalPrice) * 100)
            : 0;
          
          return (
            <div key={template.id} className="group flex flex-col items-center">
              <Link href={`/create/${template.id}`} className="w-full">
                <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-orange-100 flex flex-col relative group-hover:-translate-y-1">
                  
                  {/* Discount Badge */}
                  {discount > 0 && (
                    <div className="absolute top-3 right-3 z-20 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg animate-pulse">
                      {discount}% OFF
                    </div>
                  )}

                  {/* Full Document Aspect Container */}
                  <div className="relative aspect-[1/1.414] bg-gray-50 overflow-hidden">
                    
                    {/* Render Real Full Document Preview */}
                    <div className="absolute inset-0 flex items-start justify-center overflow-hidden pointer-events-none select-none">
                      <div className="transform scale-[0.38] origin-top w-[794px] h-[1123px] bg-white shadow-sm">
                        <GenericTemplate data={candidateData} config={template.config} />
                      </div>
                    </div>

                    {/* Hover CTA Overlay */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 z-30 p-4">
                      <span className="bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                        <span>Use This Template</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                      <p className="text-xs text-white/90 mt-2 font-medium">
                        {template.free ? 'Free Download' : `Premium Template`}
                      </p>
                    </div>
                  </div>

                  {/* Card Title & Tagline with Price Anchoring */}
                  <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 text-base group-hover:text-orange-600 transition">
                        {template.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5 font-medium">
                        {template.config.borderStyle.replace('-', ' ')} border
                      </p>
                    </div>

                    {template.free ? (
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                        FREE
                      </span>
                    ) : (
                      <div className="flex flex-col items-end">
                        {template.originalPrice && (
                          <span className="text-[10px] text-gray-400 line-through font-medium">
                            {'\u20B9'}{template.originalPrice}
                          </span>
                        )}
                        <span className="text-sm font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Crown className="w-3 h-3 text-amber-600" />
                          {'\u20B9'}{template.price}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <div className="mt-14 text-center">
        <Link
          href="/templates"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-200 transition transform hover:scale-105"
        >
          <span>View All {templates.length} Templates</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <p className="mt-3 text-xs text-gray-500 flex items-center justify-center gap-1.5">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span>Premium templates from <span className="line-through text-gray-400">{'\u20B9'}199</span> <span className="font-bold text-emerald-700">{'\u20B9'}49</span> — Limited time offer</span>
        </p>
      </div>
    </section>
  );
}
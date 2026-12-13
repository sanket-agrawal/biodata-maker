"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Language, useLanguage } from '@/app/context/LanguageContext';

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'te', label: 'తెలుగు' },
] as const;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-orange-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-[#8B4513] tracking-tight">
              Biodata Maker
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 items-center">
            <Link href="/" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Home
            </Link>
            <Link href="/templates" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Templates
            </Link>
            <Link href="/marathi-biodata" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Marathi
            </Link>
            <Link href="/hindu-biodata" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Hindu
            </Link>
            <Link href="/muslim-biodata" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Muslim
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-[#8B4513] px-1 py-2 text-sm font-medium transition-colors">
              Guides
            </Link>
          </nav>

          {/* Right side controls */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-orange-50/80 border border-orange-200 rounded-lg px-2.5 py-1.5">
              <Globe className="w-3.5 h-3.5 text-[#8B4513]" />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <Link
              href="/create"
              className="bg-[#C05621] hover:bg-[#9C4215] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 shadow-sm"
            >
              Create Biodata
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-orange-50 border border-orange-200 rounded-md px-2 py-1 text-xs font-semibold text-gray-800"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[#8B4513] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#8B4513]"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[
              { label: 'Home', href: '/' },
              { label: 'Templates', href: '/templates' },
              { label: 'Marathi Biodata', href: '/marathi-biodata' },
              { label: 'Hindu Biodata', href: '/hindu-biodata' },
              { label: 'Muslim Biodata', href: '/muslim-biodata' },
              { label: 'Biodata Guides', href: '/blog' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#8B4513] hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 pb-2 px-3">
              <Link
                href="/create"
                className="block w-full text-center bg-[#C05621] hover:bg-[#9C4215] text-white px-4 py-2.5 rounded-lg text-base font-semibold transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Create Biodata
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

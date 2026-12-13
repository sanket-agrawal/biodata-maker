import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#5D2E14] text-orange-50 py-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Biodata Maker</h3>
            <p className="text-orange-100/80 leading-relaxed">
              Create marriage biodata online using traditional, royal, and modern templates for all communities. Download in print-ready PDF, PNG, or JPG format. Please note this is a biodata design tool, not a matchmaking service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/templates" className="hover:text-white transition-colors">Templates</Link></li>
              <li><Link href="/create" className="hover:text-white transition-colors">Create Biodata</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Guides &amp; Tips</Link></li>
              <li><Link href="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Languages</h4>
            <ul className="space-y-3">
              {[
                'Marathi Biodata',
                'Gujarati Biodata',
                'English Biodata',
                'Bengali Biodata',
                'Tamil Biodata',
                'Telugu Biodata',
              ].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Communities */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Communities</h4>
            <ul className="space-y-3">
              {['Muslim Biodata', 'Hindu Biodata', 'Buddhist Biodata'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info & Copyright */}
        <div className="border-t border-orange-900/50 pt-8 text-center text-xs text-orange-200/70 space-y-4">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" />
              <span>Email: support@biodatamaker.app</span>
            </div>
            <div className="hidden md:block">|</div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>New Delhi, India</span>
            </div>
          </div>

          <div className="pt-2">
            <span className="block md:inline mb-2 md:mb-0">
              © {new Date().getFullYear()} Biodata Maker. All rights reserved.
            </span>
            <span className="hidden md:inline mx-2">|</span>
            <div className="inline-flex flex-wrap justify-center gap-4">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
              <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
              <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

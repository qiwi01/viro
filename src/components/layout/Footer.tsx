'use client';

import Link from 'next/link';
import { HiOutlineMail, HiOutlineMap } from 'react-icons/hi';
import { FiPhone } from 'react-icons/fi';
import { FaInstagram, FaTwitter, FaYoutube, FaTiktok } from 'react-icons/fa';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop All', href: '/fashion' },
  { name: 'New Arrivals', href: '/fashion?filter=new' },
  { name: 'Men', href: '/fashion?gender=men' },
  { name: 'Women', href: '/fashion?gender=women' },
  { name: 'Sale', href: '/fashion?sale=true' },
];

const customerLinks = [
  { name: 'Help & FAQ', href: '#' },
  { name: 'Shipping & Delivery', href: '#' },
  { name: 'Returns & Exchanges', href: '#' },
  { name: 'Size Guide', href: '#' },
  { name: 'Contact Us', href: '#' },
  { name: 'Track My Order', href: '#' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
  { name: 'Cookie Policy', href: '#' },
  { name: 'Accessibility', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white mt-auto">
      {/* ===== NEWSLETTER SECTION ===== */}
      <div className="border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-10 lg:py-14">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl lg:text-3xl text-white mb-2">
              Join the Vori Edit
            </h3>
            <p className="text-sm text-gray-400 mb-6 max-w-md mx-auto leading-relaxed">
              Subscribe to receive exclusive access to new drops, early sale notifications, and curated style inspiration straight to your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-5 py-3 bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap px-6 py-3">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ===== MAIN FOOTER CONTENT ===== */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column - spans 2 columns on large screens */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-[family-name:var(--font-heading)] text-2xl font-bold italic tracking-wider text-white">
                VORI
              </span>
            </Link>
            <p className="text-[10px] text-gray-500 tracking-[0.3em] uppercase mt-1 mb-5">
              Fashion Redefined
            </p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Premium fashion curated for the discerning. We believe in timeless style, exceptional quality, and sustainable luxury — bridging global fashion with African creativity.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: FaInstagram, label: 'Instagram' },
                { icon: FaTwitter, label: 'Twitter' },
                { icon: FaYoutube, label: 'YouTube' },
                { icon: FaTiktok, label: 'TikTok' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Contact info */}
            <div className="mt-6 space-y-2.5">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <HiOutlineMap className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <HiOutlineMail className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <a href="mailto:hello@vori.fashion" className="hover:text-white transition-colors">hello@vori.fashion</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <FiPhone className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <a href="tel:+2348000000000" className="hover:text-white transition-colors">+234 800 000 0000</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-gray-500 font-medium mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-gray-500 font-medium mb-5">Customer Service</h4>
            <ul className="space-y-3">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-gray-500 font-medium mb-5">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} Vori. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors duration-200">Terms of Service</Link>
              <span className="text-gray-600">Built with precision by <span className="text-gray-400 font-medium">FaiTech</span></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
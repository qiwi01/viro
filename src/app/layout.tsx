'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchModal from '@/components/shared/SearchModal';
import MobileMenu from '@/components/layout/MobileMenu';
import { useUIStore } from '@/store/uiStore';
import { useCartStore } from '@/store/cartStore';
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showLoader, setShowLoader] = useState(true);
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [showConstruction, setShowConstruction] = useState(false);
  const { setLoaded } = useUIStore();

  // Initial loader fade
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaderHidden(true);
      setLoaded();
      setTimeout(() => setShowLoader(false), 800);
    }, 3200);
    return () => clearTimeout(timer);
  }, [setLoaded]);

  // FaiTech construction overlay: shows every 5 seconds for 2 seconds
  useEffect(() => {
    const firstShow = setTimeout(() => setShowConstruction(true), 3500);
    const firstHide = setTimeout(() => setShowConstruction(false), 5500);

    const interval = setInterval(() => {
      setShowConstruction(true);
      setTimeout(() => setShowConstruction(false), 2000);
    }, 7000);

    return () => {
      clearTimeout(firstShow);
      clearTimeout(firstHide);
      clearInterval(interval);
    };
  }, []);

  // Lock scroll when cart or mobile menu is open
  const { isOpen } = useCartStore();
  const { isMobileMenuOpen } = useUIStore();

  useEffect(() => {
    if (isOpen || isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, isMobileMenuOpen]);

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Vori — Fashion Redefined. Premium fashion e-commerce platform." />
        <meta name="theme-color" content="#0A0A0A" />
        <link rel="icon" href="/favicon.ico" />
        <title>Vori — Fashion Redefined</title>
      </head>
      <body className="bg-[#FAFAF8] text-[#1A1A1A] min-h-screen flex flex-col">
        {/* Luxury Loader - Only once on initial load */}
        {showLoader && (
          <div className={`luxury-loader ${loaderHidden ? 'hidden' : ''}`}>
            <div className="loader-brand">VORI</div>
            <div className="loader-line" />
            <div className="loader-sub">Fashion Redefined</div>
          </div>
        )}

        {/* FaiTech Construction Overlay - Elaborate design */}
        <AnimatePresence>
          {showConstruction && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="fixed inset-0 z-[9998] pointer-events-none flex items-center justify-center"
            >
              {/* Background with animated gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/95 via-[#1A0A0E]/90 to-[#0A0A0A]/95" />
              
              {/* Animated floating orbs */}
              <div className="absolute w-96 h-96 rounded-full bg-[#5C2D38]/20 blur-[120px] -top-20 -right-20 animate-pulse" style={{ animationDuration: '4s' }} />
              <div className="absolute w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-[100px] -bottom-20 -left-20 animate-pulse" style={{ animationDuration: '5s' }} />

              {/* Radial border decoration */}
              <div className="absolute w-[600px] h-[600px] rounded-full border border-[#D4AF37]/5" />
              <div className="absolute w-[500px] h-[500px] rounded-full border border-[#D4AF37]/10" />
              <div className="absolute w-[400px] h-[400px] rounded-full border border-[#D4AF37]/15" />

              {/* Main content card */}
              <div className="relative z-10 text-center max-w-lg mx-auto px-8">
                {/* Top decorative line */}
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]" />
                  <div className="w-2 h-2 rotate-45 bg-[#D4AF37]/60" />
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]" />
                </div>

                {/* Code icon */}
                <div className="mb-5 flex justify-center">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-xl bg-[#5C2D38]/20 border border-[#5C2D38]/30 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                      </svg>
                    </div>
                    {/* Pulsing dot */}
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#D4AF37] animate-ping" style={{ animationDuration: '1.5s' }} />
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#D4AF37]" />
                  </div>
                </div>

                {/* Main text */}
                <h3 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                  Under <span className="text-[#D4AF37] italic">Codestruction</span>
                </h3>

                {/* Separator */}
                <div className="flex items-center justify-center gap-3 my-4">
                  <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[#5C2D38]" />
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[#5C2D38]" />
                </div>

                {/* Byline */}
                <p className="text-sm text-gray-400 font-light tracking-[0.2em] uppercase mb-2">
                  Crafted with precision by
                </p>
                <p className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl italic tracking-wider text-white flex items-center justify-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  FaiTech
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                </p>

                {/* Bottom tagline */}
                <p className="mt-4 text-[10px] text-gray-600 tracking-[0.3em] uppercase">
                  Building the future of fashion
                </p>

                {/* Bottom decorative line */}
                <div className="flex items-center justify-center gap-3 mt-6">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]" />
                  <div className="w-2 h-2 rotate-45 bg-[#D4AF37]/40" />
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1A1A1A',
              color: '#fff',
              fontSize: '14px',
              borderRadius: '0',
            },
            success: {
              iconTheme: { primary: '#D4AF37', secondary: '#fff' },
            },
          }}
        />

        <Header />
        <MobileMenu />
        <CartDrawer />
        <SearchModal />

        {/* Main content with global page padding */}
        <main className="flex-1 px-4 md:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </body>
    </html>
  );
}
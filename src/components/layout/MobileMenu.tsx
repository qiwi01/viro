'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineHeart, HiOutlineUser } from 'react-icons/hi';
import { useUIStore } from '@/store/uiStore';
import { useWishlistStore } from '@/store/wishlistStore';

const mobileLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop All', href: '/fashion' },
  { name: 'New Arrivals', href: '/fashion?filter=new' },
  { name: 'Men', href: '/fashion?gender=men' },
  { name: 'Women', href: '/fashion?gender=women' },
  { name: 'Accessories', href: '/fashion?category=accessories' },
  { name: 'Sale', href: '/fashion?sale=true' },
  { name: 'Wishlist', href: '/wishlist' },
  { name: 'My Account', href: '/account' },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
  const { items: wishlistItems } = useWishlistStore();

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={closeMobileMenu}
          />

          {/* Menu panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[300px] max-w-[85vw] bg-white z-50 shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold italic">
                VORI
              </span>
              <button
                onClick={closeMobileMenu}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            <nav className="p-4">
              <ul className="space-y-1">
                {mobileLinks.map((link) => {
                  const isWishlist = link.name === 'Wishlist';
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded transition-colors"
                      >
                        {link.name}
                        {isWishlist && wishlistItems.length > 0 && (
                          <span className="bg-[#D4AF37] text-xs px-2 py-0.5 rounded-full text-white">
                            {wishlistItems.length}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <HiOutlineUser className="w-5 h-5" />
                <span>Sign In / Register</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
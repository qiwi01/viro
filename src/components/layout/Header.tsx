'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSearch, HiOutlineHeart, HiOutlineShoppingBag, HiOutlineMenu, HiOutlineUser, HiChevronDown } from 'react-icons/hi';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/fashion' },
  { name: 'New Arrivals', href: '/fashion?filter=new' },
  { name: 'Men', href: '/fashion?gender=men' },
  { name: 'Women', href: '/fashion?gender=women' },
  { name: 'Sale', href: '/fashion?sale=true' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const { openCart, getItemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { openSearch, toggleMobileMenu } = useUIStore();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Top bar - hidden when transparent, shown when scrolled */}
      {scrolled && (
        <div className="hidden lg:block border-b border-gray-100">
          <div className="max-w-[1440px] mx-auto px-6 py-2 flex items-center justify-between text-xs text-gray-500">
            <span>Free shipping on orders over ₦100,000</span>
            <div className="flex items-center gap-6">
              <Link href="/account" className="hover:text-[#D4AF37] transition-colors">My Account</Link>
              <Link href="/wishlist" className="hover:text-[#D4AF37] transition-colors">Wishlist ({wishlistItems.length})</Link>
            </div>
          </div>
        </div>
      )}

      {/* Main nav */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className={`lg:hidden p-2 -ml-2 rounded transition-colors ${
              scrolled ? 'hover:bg-gray-100 text-gray-700' : 'hover:bg-white/10 text-white'
            }`}
            aria-label="Menu"
          >
            <HiOutlineMenu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className={`font-[family-name:var(--font-heading)] text-2xl lg:text-3xl font-bold italic tracking-wider transition-colors ${
              scrolled ? 'text-black' : 'text-white'
            }`}>
              VORI
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium transition-colors relative group ${
                  scrolled
                    ? 'text-gray-700 hover:text-black'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-4 right-4 h-[1.5px] scale-x-0 group-hover:scale-x-100 transition-transform origin-left ${
                  scrolled ? 'bg-black' : 'bg-white'
                }`} />
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button className={`px-4 py-2 text-sm font-medium transition-colors flex items-center gap-1 ${
                scrolled
                  ? 'text-gray-700 hover:text-black'
                  : 'text-white/80 hover:text-white'
              }`}>
                Categories <HiChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 bg-white shadow-xl border border-gray-100 p-6 min-w-[600px] grid grid-cols-3 gap-6"
                  >
                    <div>
                      <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3">Clothing</h4>
                      <ul className="space-y-2">
                        {['Dresses', 'Shirts', 'Pants', 'Blazers', 'Knitwear', 'Skirts'].map((cat) => (
                          <li key={cat}>
                            <Link href={`/fashion?category=${cat.toLowerCase()}`} className="text-sm text-gray-700 hover:text-black transition-colors">
                              {cat}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3">Accessories</h4>
                      <ul className="space-y-2">
                        {['Bags', 'Scarves', 'Belts', 'Jewelry', 'Hats'].map((cat) => (
                          <li key={cat}>
                            <Link href={`/fashion?category=${cat.toLowerCase()}`} className="text-sm text-gray-700 hover:text-black transition-colors">
                              {cat}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3">Collections</h4>
                      <ul className="space-y-2">
                        <li><Link href="/fashion?filter=new" className="text-sm text-gray-700 hover:text-black transition-colors">New Arrivals</Link></li>
                        <li><Link href="/fashion?sale=true" className="text-sm text-gray-700 hover:text-black transition-colors">Sale</Link></li>
                        <li><Link href="/fashion" className="text-sm text-gray-700 hover:text-black transition-colors">Best Sellers</Link></li>
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-1">
            <button
              onClick={openSearch}
              className={`p-2.5 rounded-full transition-colors ${
                scrolled
                  ? 'hover:bg-gray-100 text-gray-700'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Search"
            >
              <HiOutlineSearch className="w-5 h-5" />
            </button>

            <Link
              href="/account"
              className={`hidden lg:block p-2.5 rounded-full transition-colors ${
                scrolled
                  ? 'hover:bg-gray-100 text-gray-700'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Account"
            >
              <HiOutlineUser className="w-5 h-5" />
            </Link>

            <Link
              href="/wishlist"
              className={`hidden lg:relative lg:block p-2.5 rounded-full transition-colors ${
                scrolled
                  ? 'hover:bg-gray-100 text-gray-700'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Wishlist"
            >
              <HiOutlineHeart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="cart-badge">{wishlistItems.length}</span>
              )}
            </Link>

            <button
              onClick={openCart}
              className={`relative p-2.5 rounded-full transition-colors ${
                scrolled
                  ? 'hover:bg-gray-100 text-gray-700'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Cart"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="cart-badge">{itemCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
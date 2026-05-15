'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineSearch, HiTrendingUp } from 'react-icons/hi';
import { useUIStore } from '@/store/uiStore';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

const trendingSearches = ['Blazers', 'Dresses', 'Cashmere', 'Sneakers', 'Bags'];

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof products>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const resetSearch = useCallback(() => {
    setQuery('');
    setResults([]);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      resetSearch();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen, resetSearch]);

  useEffect(() => {
    if (query.length < 2) {
      if (results.length > 0) setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
    setResults(filtered.slice(0, 8));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={closeSearch}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white shadow-2xl"
          >
            <div className="max-w-3xl mx-auto px-4 py-6">
              <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                <HiOutlineSearch className="w-6 h-6 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search products, categories, brands..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 text-lg outline-none placeholder:text-gray-300"
                />
                <button
                  onClick={closeSearch}
                  className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                  aria-label="Close search"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 max-h-[60vh] overflow-y-auto">
                {results.length > 0 ? (
                  <ul className="space-y-2">
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/fashion/${product.slug}`}
                          onClick={closeSearch}
                          className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded transition-colors"
                        >
                          <div className="w-12 h-16 bg-gray-100 flex-shrink-0 overflow-hidden">
                            <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.category}</p>
                          </div>
                          <p className="text-sm font-medium">{formatPrice(product.salePrice || product.basePrice)}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : query.length >= 2 ? (
                  <div className="text-center py-8 text-gray-400 text-sm">
                    No results found for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-6 py-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <HiTrendingUp className="w-4 h-4" />
                        <span className="text-xs tracking-wider uppercase">Trending</span>
                      </div>
                      <ul className="space-y-2">
                        {trendingSearches.map((term) => (
                          <li key={term}>
                            <button
                              onClick={() => setQuery(term)}
                              className="text-sm text-gray-700 hover:text-black transition-colors"
                            >
                              {term}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
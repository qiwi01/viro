'use client';

import { Suspense } from 'react';
import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { HiOutlineAdjustments, HiX, HiChevronDown, HiOutlineViewGrid, HiOutlineViewList } from 'react-icons/hi';
import { products } from '@/data/products';
import { useUIStore } from '@/store/uiStore';
import ProductCard from '@/components/product/ProductCard';
import { formatPrice } from '@/lib/utils';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-low' },
  { label: 'Price: High to Low', value: 'price-high' },
  { label: 'Most Popular', value: 'popular' },
];

const allGenders = ['men', 'women', 'unisex'];
const allCategories = ['All', 'Blazers', 'Outerwear', 'Shirts', 'Dresses', 'Pants', 'Accessories', 'Shoes', 'Knitwear', 'Skirts'];
const allSizes = ['XS', 'S', 'M', 'L', 'XL', '30', '32', '34', '36', '38', '39', '40', '41', '42', '43', '44', '85cm', '90cm', '95cm', '100cm', 'ONE SIZE'];
const allBrands = ['All', 'Vori', 'Vori Luxe'];
const priceRanges = [
  { label: 'Under ₦50,000', min: 0, max: 50000 },
  { label: '₦50,000 - ₦100,000', min: 50000, max: 100000 },
  { label: '₦100,000 - ₦200,000', min: 100000, max: 200000 },
  { label: 'Over ₦200,000', min: 200000, max: Infinity },
];

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { viewMode, setViewMode } = useUIStore();

  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedGender, setSelectedGender] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [showSaleOnly, setShowSaleOnly] = useState(false);
  const [showNewOnly, setShowNewOnly] = useState(false);

  useEffect(() => {
    const gender = searchParams.get('gender');
    const category = searchParams.get('category');
    const filter = searchParams.get('filter');
    const sale = searchParams.get('sale');

    if (gender) setSelectedGender(gender);
    if (category) {
      const cat = category.charAt(0).toUpperCase() + category.slice(1);
      if (allCategories.includes(cat)) setSelectedCategory(cat);
    }
    if (filter === 'new') setShowNewOnly(true);
    if (sale === 'true') setShowSaleOnly(true);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedGender) {
      result = result.filter(p => p.gender === selectedGender || p.gender === 'unisex');
    }
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (selectedSizes.length > 0) {
      result = result.filter(p => p.sizes?.some(s => selectedSizes.includes(s)));
    }
    if (selectedBrand && selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }
    if (priceRange) {
      result = result.filter(p => {
        const price = p.salePrice || p.basePrice;
        return price >= priceRange.min && price <= priceRange.max;
      });
    }
    if (showSaleOnly) result = result.filter(p => p.onSale);
    if (showNewOnly) result = result.filter(p => p.isNew);

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice)); break;
      case 'price-high': result.sort((a, b) => (b.salePrice || b.basePrice) - (a.salePrice || a.basePrice)); break;
      case 'popular': result.sort((a, b) => b.rating - a.rating); break;
      default: result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    }
    return result;
  }, [selectedGender, selectedCategory, selectedSizes, selectedBrand, priceRange, showSaleOnly, showNewOnly, sortBy]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const clearFilters = () => {
    setSelectedGender('');
    setSelectedCategory('All');
    setSelectedSizes([]);
    setSelectedBrand('All');
    setPriceRange(null);
    setShowSaleOnly(false);
    setShowNewOnly(false);
    setSortBy('newest');
  };

  const hasActiveFilters = selectedGender || selectedCategory !== 'All' || selectedSizes.length > 0 || selectedBrand !== 'All' || priceRange || showSaleOnly || showNewOnly;

  return (
    <div className="pt-24 lg:pt-28">
      <div className="max-w-[1440px] mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500 tracking-wider uppercase">Shop</p>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl mt-1">
              {selectedCategory !== 'All' ? selectedCategory : selectedGender ? `${selectedGender.charAt(0).toUpperCase() + selectedGender.slice(1)}'s Fashion` : 'All Collections'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`} aria-label="Grid view">
                <HiOutlineViewGrid className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`} aria-label="List view">
                <HiOutlineViewList className="w-4 h-4" />
              </button>
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-2 text-sm border transition-colors ${showFilters || hasActiveFilters ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-gray-400'}`}>
              <HiOutlineAdjustments className="w-4 h-4" />
              Filters
              {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />}
            </button>
            <div className="relative">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} title="Sort by" className="appearance-none px-4 py-2 pr-8 text-sm border border-gray-200 bg-white focus:outline-none focus:border-black">
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 pb-16">
        <div className="flex gap-8">
          <motion.aside initial={false} animate={{ width: showFilters ? 280 : 0, opacity: showFilters ? 1 : 0 }} className="hidden lg:block overflow-hidden flex-shrink-0">
            <div className="w-[280px] pr-4 space-y-8">
              <div>
                <h4 className="text-xs tracking-wider uppercase text-gray-500 mb-3">Gender</h4>
                <div className="flex flex-wrap gap-2">
                  {allGenders.map((g) => (
                    <button key={g} onClick={() => setSelectedGender(selectedGender === g ? '' : g)} className={`px-3 py-1.5 text-xs border transition-colors ${selectedGender === g ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-gray-400'}`}>
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs tracking-wider uppercase text-gray-500 mb-3">Category</h4>
                <ul className="space-y-2">
                  {allCategories.map((cat) => (
                    <li key={cat}>
                      <button onClick={() => setSelectedCategory(cat)} className={`text-sm transition-colors ${selectedCategory === cat ? 'text-black font-medium' : 'text-gray-500 hover:text-black'}`}>
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs tracking-wider uppercase text-gray-500 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range, i) => (
                    <button key={i} onClick={() => setPriceRange(priceRange?.min === range.min && priceRange?.max === range.max ? null : range)} className={`block text-sm transition-colors ${priceRange?.min === range.min && priceRange?.max === range.max ? 'text-black font-medium' : 'text-gray-500 hover:text-black'}`}>
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs tracking-wider uppercase text-gray-500 mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button key={size} onClick={() => toggleSize(size)} className={`w-10 h-10 text-xs border transition-colors ${selectedSizes.includes(size) ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-gray-400'}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs tracking-wider uppercase text-gray-500 mb-3">Brand</h4>
                <div className="space-y-2">
                  {allBrands.map((brand) => (
                    <button key={brand} onClick={() => setSelectedBrand(brand)} className={`block text-sm transition-colors ${selectedBrand === brand ? 'text-black font-medium' : 'text-gray-500 hover:text-black'}`}>
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={showSaleOnly} onChange={() => setShowSaleOnly(!showSaleOnly)} className="w-4 h-4 accent-black" />
                  <span className="text-sm">Sale Items Only</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={showNewOnly} onChange={() => setShowNewOnly(!showNewOnly)} className="w-4 h-4 accent-black" />
                  <span className="text-sm">New Arrivals Only</span>
                </label>
              </div>
              {hasActiveFilters && <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-black underline underline-offset-2">Clear all filters</button>}
            </div>
          </motion.aside>

          <div className="flex-1">
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedGender && <span className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100">{selectedGender}<button onClick={() => setSelectedGender('')} aria-label="Remove gender filter"><HiX className="w-3 h-3" /></button></span>}
                {selectedCategory !== 'All' && <span className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100">{selectedCategory}<button onClick={() => setSelectedCategory('All')} aria-label="Remove category filter"><HiX className="w-3 h-3" /></button></span>}
                {priceRange && <span className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100">{priceRange.max === Infinity ? 'Over ₦200,000' : `₦${priceRange.min.toLocaleString()} - ₦${priceRange.max.toLocaleString()}`}<button onClick={() => setPriceRange(null)} aria-label="Remove price filter"><HiX className="w-3 h-3" /></button></span>}
                {showSaleOnly && <span className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100">Sale<button onClick={() => setShowSaleOnly(false)} aria-label="Remove sale filter"><HiX className="w-3 h-3" /></button></span>}
                {showNewOnly && <span className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-gray-100">New<button onClick={() => setShowNewOnly(false)} aria-label="Remove new filter"><HiX className="w-3 h-3" /></button></span>}
              </div>
            )}
            <p className="text-sm text-gray-500 mb-6">{filteredProducts.length} products</p>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 mb-4">No products found matching your criteria.</p>
                <button onClick={clearFilters} className="text-sm text-[#D4AF37] hover:underline">Clear filters</button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-6 p-4 border border-gray-100">
                    <div className="w-32 h-40 bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 tracking-wider uppercase">{product.brand}</p>
                      <h3 className="font-medium mt-1">{product.name}</h3>
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="font-semibold">{formatPrice(product.salePrice || product.basePrice)}</span>
                        {product.salePrice && <span className="text-sm text-gray-400 line-through">{formatPrice(product.basePrice)}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="pt-24 lg:pt-28 min-h-screen flex items-center justify-center"><div className="animate-pulse text-gray-400">Loading...</div></div>}>
      <ShopContent />
    </Suspense>
  );
}
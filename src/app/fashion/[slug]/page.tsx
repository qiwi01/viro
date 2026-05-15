'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiOutlineShoppingBag, HiOutlineShare, HiOutlineMinus, HiOutlinePlus, HiOutlineTruck, HiOutlineRefresh, HiOutlineShieldCheck } from 'react-icons/hi';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find(p => p.slug === params.slug);
  const { addItem } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();
  const { addRecentlyViewed } = useUIStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) addRecentlyViewed(product.id);
  }, [product?.id, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-heading mb-4">Product Not Found</h1>
          <p className="text-gray-500 mb-8">This product does not exist or has been removed.</p>
          <Link href="/fashion" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const currentPrice = product.salePrice || product.basePrice;
  const isInWishlist = isWishlisted(product.id);

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes?.[0] || 'ONE SIZE';
    const variant = product.variants.find(v => v.size === size) || product.variants[0];
    if (variant) {
      addItem(product, variant, quantity);
      toast.success('Added to cart!');
    }
  };

  const handleToggleWishlist = () => {
    toggleItem(product);
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    }
  };

  return (
    <div className="pt-24 lg:pt-28">
      <div className="max-w-[1440px] mx-auto py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          <Link href="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <Link href="/fashion" className="hover:text-black">Shop</Link>
          <span>/</span>
          <Link href={`/fashion?category=${product.category.toLowerCase()}`} className="hover:text-black">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-800">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div>
            <div className="aspect-[4/5] overflow-hidden bg-gray-100 mb-4 relative group">
              <img
                src={product.images[selectedImage]?.url}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.onSale && product.salePrice && (
                <span className="absolute top-4 left-4 bg-[#D4AF37] text-black text-xs font-medium px-3 py-1.5 tracking-wider uppercase">
                  -{calculateDiscount(product.basePrice, product.salePrice)}% Off
                </span>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-24 overflow-hidden border-2 transition-colors ${
                    index === selectedImage ? 'border-black' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-xs text-gray-500 tracking-wider uppercase mb-2">{product.brand}</p>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-[#D4AF37]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-semibold text-[#D4AF37]">{formatPrice(currentPrice)}</span>
              {product.salePrice && (
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.basePrice)}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium mb-3">Color: <span className="text-gray-500">{selectedColor || 'Select'}</span></p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.name ? 'border-black scale-110' : 'border-gray-200 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium">Size: <span className="text-gray-500">{selectedSize || 'Select'}</span></p>
                  <button onClick={() => setShowSizeGuide(true)} className="text-xs text-[#D4AF37] hover:underline">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const variant = product.variants.find(v => v.size === size);
                    const isOutOfStock = variant && variant.stock === 0;
                    return (
                      <button
                        key={size}
                        onClick={() => !isOutOfStock && setSelectedSize(size)}
                        disabled={isOutOfStock}
                        className={`min-w-[48px] h-12 px-3 text-sm border transition-colors ${
                          selectedSize === size
                            ? 'border-black bg-black text-white'
                            : isOutOfStock
                              ? 'border-gray-100 text-gray-300 cursor-not-allowed line-through'
                              : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-sm font-medium mb-3">Quantity</p>
              <div className="qty-selector inline-flex">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><HiOutlineMinus className="w-4 h-4" /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><HiOutlinePlus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button onClick={handleAddToCart} className="btn-primary flex-1">
                <HiOutlineShoppingBag className="w-5 h-5" />
                Add to Cart - {formatPrice(currentPrice * quantity)}
              </button>
              <button onClick={handleAddToCart} className="btn-gold flex-1">
                Buy Now
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`btn-icon outline ${isInWishlist ? 'active' : ''}`}
                aria-label="Toggle wishlist"
              >
                <HiOutlineHeart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
              </button>
              <button onClick={handleShare} className="btn-icon outline" aria-label="Share">
                <HiOutlineShare className="w-5 h-5" />
              </button>
            </div>

            {/* Delivery info */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <HiOutlineTruck className="w-5 h-5 text-gray-400" />
                <span>Free shipping on orders over ₦100,000</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <HiOutlineRefresh className="w-5 h-5 text-gray-400" />
                <span>Easy returns within 14 days</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <HiOutlineShieldCheck className="w-5 h-5 text-gray-400" />
                <span>100% authentic guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 lg:mt-24">
            <div className="mb-8">
              <p className="section-subtitle">Complete the Look</p>
              <h2 className="section-heading mt-2">You May Also Like</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowSizeGuide(false)}>
          <div className="bg-white max-w-lg w-full p-8" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl mb-6">Size Guide</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2 text-left">Size</th>
                  <th className="py-2 text-left">Chest (cm)</th>
                  <th className="py-2 text-left">Waist (cm)</th>
                  <th className="py-2 text-left">Hip (cm)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: 'XS', chest: '86-91', waist: '66-71', hip: '86-91' },
                  { size: 'S', chest: '91-96', waist: '71-76', hip: '91-96' },
                  { size: 'M', chest: '96-101', waist: '76-81', hip: '96-101' },
                  { size: 'L', chest: '101-106', waist: '81-86', hip: '101-106' },
                  { size: 'XL', chest: '106-111', waist: '86-91', hip: '106-111' },
                ].map((row) => (
                  <tr key={row.size} className="border-b border-gray-100">
                    <td className="py-2 font-medium">{row.size}</td>
                    <td className="py-2 text-gray-600">{row.chest}</td>
                    <td className="py-2 text-gray-600">{row.waist}</td>
                    <td className="py-2 text-gray-600">{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => setShowSizeGuide(false)} className="btn-primary w-full mt-6">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
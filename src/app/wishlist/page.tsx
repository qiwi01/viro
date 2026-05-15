'use client';

import Link from 'next/link';
import { HiOutlineHeart, HiOutlineShoppingBag } from 'react-icons/hi';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleMoveToCart = (productId: string) => {
    const product = items.find(p => p.id === productId);
    if (product && product.variants.length > 0) {
      addItem(product, product.variants[0]);
      removeItem(productId);
      toast.success('Moved to cart!');
    }
  };

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="mb-8">
          <p className="text-xs text-gray-500 tracking-wider uppercase">Saved Items</p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl mt-1">My Wishlist ({items.length})</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineHeart className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <h2 className="text-2xl font-heading mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Save your favorite items and they'll appear here.</p>
            <Link href="/fashion" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {items.map((product) => (
              <div key={product.id} className="group">
                <Link href={`/fashion/${product.slug}`}>
                  <div className="aspect-[3/4] bg-gray-100 overflow-hidden relative">
                    <img
                      src={product.images[0]?.url}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => { e.preventDefault(); removeItem(product.id); toast.success('Removed from wishlist'); }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <HiOutlineHeart className="w-4 h-4 text-red-500 fill-current" />
                    </button>
                  </div>
                </Link>
                <div className="mt-3">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{product.brand}</p>
                  <Link href={`/fashion/${product.slug}`} className="text-sm font-medium block truncate hover:underline">
                    {product.name}
                  </Link>
                  <p className="text-sm font-medium mt-1">{formatPrice(product.salePrice || product.basePrice)}</p>
                  <button
                    onClick={() => handleMoveToCart(product.id)}
                    className="mt-2 w-full py-2 text-xs font-medium tracking-wider uppercase border border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <HiOutlineShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
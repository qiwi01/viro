'use client';

import Link from 'next/link';
import { HiOutlineHeart, HiOutlineShoppingBag, HiOutlineEye } from 'react-icons/hi';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'small' | 'large';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();
  const isInWishlist = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.variants.length > 0) {
      addItem(product, product.variants[0]);
      toast.success('Added to cart');
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const price = product.salePrice || product.basePrice;
  const hasDiscount = product.onSale && product.salePrice;
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);

  return (
    <div className="group">
      <Link href={`/fashion/${product.slug}`}>
        <div className="aspect-[3/4] bg-gray-100 overflow-hidden relative">
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />

          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="bg-white text-black text-[10px] font-medium px-2.5 py-1 tracking-wider uppercase shadow-sm">
                New
              </span>
            )}
            {hasDiscount && (
              <span className="bg-[#D4AF37] text-black text-[10px] font-medium px-2.5 py-1 tracking-wider uppercase shadow-sm">
                -{calculateDiscount(product.basePrice, product.salePrice!)}%
              </span>
            )}
          </div>

          {/* Low stock indicator */}
          {totalStock > 0 && totalStock <= 5 && (
            <div className="absolute top-3 right-3 z-10">
              <span className="bg-[#5C2D38] text-[#FAFAF8] text-[9px] px-2 py-0.5 tracking-wider uppercase font-medium">
                Low Stock
              </span>
            </div>
          )}

          {/* Quick actions - modern: add to cart + wishlist on ONE line */}
          <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10">
            <div className="flex gap-1.5">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#5C2D38] text-[#FAFAF8] text-[11px] font-medium py-2.5 tracking-wider uppercase hover:bg-[#7A3D4A] transition-colors flex items-center justify-center gap-1.5"
              >
                <HiOutlineShoppingBag className="w-3.5 h-3.5" />
                Add to Cart
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`w-10 h-10 flex items-center justify-center transition-colors ${
                  isInWishlist
                    ? 'bg-[#5C2D38] text-[#FAFAF8]'
                    : 'bg-white/95 text-[#5C2D38] hover:bg-[#5C2D38] hover:text-[#FAFAF8]'
                }`}
                aria-label="Toggle wishlist"
              >
                <HiOutlineHeart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-1 px-0.5">
          <p className="text-[10px] text-gray-500 tracking-[0.15em] uppercase font-medium">{product.brand}</p>
          <h3 className="text-sm font-medium truncate text-[#1A1A1A] group-hover:text-[#5C2D38] transition-colors">{product.name}</h3>
          <div className="flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-sm font-semibold text-[#5C2D38]">{formatPrice(product.salePrice!)}</span>
                <span className="text-xs text-gray-400 line-through">{formatPrice(product.basePrice)}</span>
              </>
            ) : (
              <span className="text-sm font-semibold">{formatPrice(price)}</span>
            )}
            {/* Quick rating display */}
            <span className="ml-auto text-[10px] text-gray-400">★ {product.rating}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
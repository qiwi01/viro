'use client';

import Link from 'next/link';
import { HiOutlineShoppingBag, HiOutlineTrash, HiOutlineArrowLeft } from 'react-icons/hi';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { useState } from 'react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTotal, discount, coupon, applyCoupon, removeCoupon } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const subtotal = getSubtotal();
  const total = getTotal();
  const shipping = subtotal > 100000 ? 0 : 5000;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'VORI20') {
      applyCoupon({ id: 'c1', code: 'VORI20', type: 'percentage', value: 20, minPurchase: 0, maxUses: 100, currentUses: 0, expiresAt: '2026-12-31', isActive: true });
    } else {
      alert('Invalid coupon code');
    }
  };

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs text-gray-500 tracking-wider uppercase">Cart</p>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl mt-1">Shopping Cart</h1>
          </div>
          <p className="text-sm text-gray-500">{itemCount} items</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <h2 className="text-2xl font-heading mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/fashion" className="btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const price = item.variant.salePrice || item.variant.price;
                return (
                  <div key={item.id} className="flex gap-6 p-4 border border-gray-100">
                    <Link href={`/fashion/${item.product.slug}`} className="w-24 h-32 bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img src={item.product.images[0]?.url} alt={item.product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-xs text-gray-500 tracking-wider uppercase">{item.product.brand}</p>
                          <Link href={`/fashion/${item.product.slug}`} className="font-medium hover:underline">{item.product.name}</Link>
                          {item.variant.size && <p className="text-sm text-gray-500 mt-1">Size: {item.variant.size}</p>}
                        </div>
                        <p className="font-semibold">{formatPrice(price * item.quantity)}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="qty-selector">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="flex items-center gap-1 text-sm text-gray-400 hover:text-red-500 transition-colors">
                          <HiOutlineTrash className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="border border-gray-100 p-6 space-y-4">
                <h3 className="font-medium text-lg">Order Summary</h3>

                {/* Coupon */}
                <div>
                  {coupon ? (
                    <div className="flex items-center justify-between text-sm bg-gray-50 p-3">
                      <span className="text-green-600">Code: {coupon.code} applied</span>
                      <button onClick={removeCoupon} className="text-red-500 text-xs hover:underline">Remove</button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Coupon code"
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-[#5C2D38]"
                      />
                      <button onClick={handleApplyCoupon} className="btn-primary text-xs px-4 py-2">Apply</button>
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between font-semibold text-lg pt-4 border-t border-gray-100">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <Link href="/checkout" className="btn-primary w-full text-center">Proceed to Checkout</Link>
                <Link href="/fashion" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#5C2D38] transition-colors">
                  <HiOutlineArrowLeft className="w-4 h-4" /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineShoppingBag, HiOutlineTrash } from 'react-icons/hi';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTotal, discount, coupon, removeCoupon } = useCartStore();
  const subtotal = getSubtotal();
  const total = getTotal();
  const shipping = subtotal > 100000 ? 0 : 5000;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-slideover open"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <HiOutlineShoppingBag className="w-5 h-5" />
                  <span className="font-medium text-sm">Cart ({itemCount})</span>
                </div>
                <button
                  onClick={closeCart}
                  className="p-2 hover:bg-gray-100 rounded transition-colors"
                  aria-label="Close cart"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <HiOutlineShoppingBag className="w-16 h-16 text-gray-200 mb-4" />
                    <p className="text-gray-500 text-sm mb-2">Your cart is empty</p>
                    <button onClick={closeCart} className="text-sm text-[#D4AF37] hover:underline">
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {items.map((item) => {
                      const price = item.variant.salePrice || item.variant.price;
                      return (
                        <li key={item.id} className="flex gap-4 pb-4 border-b border-gray-50">
                          <div className="w-20 h-24 bg-gray-100 flex-shrink-0 overflow-hidden">
                            <img
                              src={item.product.images[0]?.url}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium truncate">{item.product.name}</h4>
                            {item.variant.size && (
                              <p className="text-xs text-gray-500 mt-0.5">Size: {item.variant.size}</p>
                            )}
                            <p className="text-sm font-medium mt-1">{formatPrice(price)}</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="qty-selector">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  aria-label="Decrease quantity"
                                >
                                  -
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  aria-label="Increase quantity"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                aria-label="Remove item"
                              >
                                <HiOutlineTrash className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-gray-100 p-4 space-y-3">
                  {coupon && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Discount ({coupon.code})</span>
                      <button onClick={removeCoupon} className="text-red-500 text-xs hover:underline">
                        Remove -{formatPrice(discount)}
                      </button>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-medium">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="btn-primary w-full text-center mt-2"
                  >
                    Checkout
                  </Link>
                  <button onClick={closeCart} className="text-center text-sm text-gray-500 hover:text-black w-full py-2 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
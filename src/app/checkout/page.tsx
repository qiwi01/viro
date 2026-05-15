'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiOutlineCheckCircle, HiOutlineLockClosed } from 'react-icons/hi';
import { useCartStore } from '@/store/cartStore';
import { formatPrice, generateId } from '@/lib/utils';
import toast from 'react-hot-toast';

const countries = ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'United Kingdom', 'United States'];
const states = ['Lagos', 'Abuja', 'Rivers', 'Ogun', 'Kaduna', 'Delta', 'Edo', 'Enugu'];

export default function CheckoutPage() {
  const { items, getSubtotal, getTotal, discount, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const total = getTotal();
  const shipping = subtotal > 100000 ? 0 : 5000;

  const [step, setStep] = useState<'shipping' | 'delivery' | 'payment' | 'success'>('shipping');
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', country: 'Nigeria', zipCode: '',
  });
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [processing, setProcessing] = useState(false);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingInfo.email || !shippingInfo.phone || !shippingInfo.address) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep('delivery');
    window.scrollTo(0, 0);
  };

  const handleDeliverySubmit = () => {
    setStep('payment');
    window.scrollTo(0, 0);
  };

  const handlePayment = async () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('success');
      clearCart();
      window.scrollTo(0, 0);
    }, 2000);
  };

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="pt-24 lg:pt-28 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl mb-4">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Add some items before checking out.</p>
          <Link href="/fashion" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="pt-24 lg:pt-28 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <HiOutlineCheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl mb-4">Order Placed!</h1>
          <p className="text-gray-500 mb-6">Your order has been placed successfully.</p>
          <p className="text-sm text-gray-400 mb-8">
            Order reference: <span className="font-mono text-black">VORI-{generateId().slice(0, 8).toUpperCase()}</span>
          </p>
          <Link href="/account" className="btn-primary">View My Orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-28">
      <div className="max-w-[1440px] mx-auto py-8">
        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { key: 'shipping', label: 'Shipping' },
            { key: 'delivery', label: 'Delivery' },
            { key: 'payment', label: 'Payment' },
          ].map((s, i) => {
            const isActive = step === s.key;
            const isComplete = ['shipping', 'delivery', 'payment'].indexOf(step) > i;
            return (
              <div key={s.key} className="flex items-center gap-4">
                <div className={`flex items-center gap-2 ${isActive ? 'text-black' : isComplete ? 'text-green-600' : 'text-gray-300'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isActive ? 'bg-black text-white' : isComplete ? 'bg-green-100 text-green-600' : 'bg-gray-100'
                  }`}>
                    {isComplete ? <HiOutlineCheckCircle className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{s.label}</span>
                </div>
                {i < 2 && <div className={`w-12 h-px ${isComplete ? 'bg-green-400' : 'bg-gray-200'}`} />}
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Shipping Information</h2>
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-fn">First Name *</label>
                      <input id="chk-fn" type="text" required value={shippingInfo.firstName} onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                    </div>
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-ln">Last Name *</label>
                      <input id="chk-ln" type="text" required value={shippingInfo.lastName} onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-em">Email *</label>
                    <input id="chk-em" type="email" required value={shippingInfo.email} onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-ph">Phone *</label>
                    <input id="chk-ph" type="tel" required value={shippingInfo.phone} onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" placeholder="+234 800 000 0000" />
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-ad">Address *</label>
                    <input id="chk-ad" type="text" required value={shippingInfo.address} onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-ci">City *</label>
                      <input id="chk-ci" type="text" required value={shippingInfo.city} onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                    </div>
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-st">State</label>
                      <select id="chk-st" value={shippingInfo.state} onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm bg-white" title="Select state">
                        <option value="">Select</option>
                        {states.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-co">Country</label>
                      <select id="chk-co" value={shippingInfo.country} onChange={(e) => setShippingInfo({...shippingInfo, country: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm bg-white" title="Select country">
                        {countries.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="chk-zi">ZIP Code</label>
                      <input id="chk-zi" type="text" value={shippingInfo.zipCode} onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#5C2D38] text-sm" />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full mt-4">Continue to Delivery</button>
                </form>
              </div>
            )}

            {step === 'delivery' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Delivery Method</h2>
                <div className="space-y-4">
                  {[
                    { id: 'standard', name: 'Standard Delivery', price: 5000, time: '5-7 business days' },
                    { id: 'express', name: 'Express Delivery', price: 15000, time: '1-2 business days' },
                    { id: 'free', name: 'Free Shipping', price: 0, time: '7-10 business days', condition: 'Orders over ₦100,000' },
                  ].map((method) => (
                    <label key={method.id} className={`block p-4 border cursor-pointer transition-colors ${
                      deliveryMethod === method.id ? 'border-[#5C2D38] bg-gray-50' : 'border-gray-200 hover:border-gray-400'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input type="radio" name="delivery" value={method.id} checked={deliveryMethod === method.id}
                            onChange={() => setDeliveryMethod(method.id)} className="accent-[#5C2D38]" />
                          <div>
                            <p className="font-medium">{method.name}</p>
                            <p className="text-sm text-gray-500">{method.time}</p>
                            {method.condition && <p className="text-xs text-[#D4AF37]">{method.condition}</p>}
                          </div>
                        </div>
                        <p className="font-medium">{method.price === 0 ? 'FREE' : formatPrice(method.price)}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep('shipping')} className="btn-outline flex-1">Back</button>
                  <button onClick={handleDeliverySubmit} className="btn-primary flex-1">Continue to Payment</button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Payment</h2>
                <div className="space-y-6">
                  <div className="p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      <input type="radio" checked readOnly className="accent-[#5C2D38]" />
                      <div>
                        <p className="font-medium">Paystack</p>
                        <p className="text-sm text-gray-500">Pay with card, bank transfer, or USSD</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 text-sm text-gray-600">
                      <p className="flex items-center gap-2"><HiOutlineLockClosed className="w-4 h-4" /> Secure payment powered by Paystack</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep('delivery')} className="btn-outline flex-1">Back</button>
                    <button onClick={handlePayment} disabled={processing} className="btn-primary flex-1 disabled:opacity-50">
                      {processing ? 'Processing...' : `Pay ${formatPrice(total)}`}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <div className="border border-gray-100 p-6 sticky top-28">
              <h3 className="font-medium text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                {items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-18 bg-gray-100 flex-shrink-0">
                      <img src={item.product.images[0]?.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-xs font-medium">{formatPrice((item.variant.salePrice || item.variant.price) * item.quantity)}</p>
                  </div>
                ))}
                {items.length > 3 && <p className="text-xs text-gray-400">+{items.length - 3} more items</p>}
              </div>
              <div className="space-y-2 text-sm pt-4 mt-4 border-t border-gray-100">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
              </div>
              <div className="flex justify-between font-semibold text-lg pt-4 border-t border-gray-100 mt-4">
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiOutlineUser, HiOutlineShoppingBag, HiOutlineHeart, HiOutlineLocationMarker, HiOutlineCog, HiOutlineLogout, HiOutlineChevronRight } from 'react-icons/hi';
import { useWishlistStore } from '@/store/wishlistStore';
import { formatPrice } from '@/lib/utils';
import { products } from '@/data/products';

type Tab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings';

const tabs: { key: Tab; label: string; icon: any }[] = [
  { key: 'profile', label: 'Profile', icon: HiOutlineUser },
  { key: 'orders', label: 'Orders', icon: HiOutlineShoppingBag },
  { key: 'wishlist', label: 'Wishlist', icon: HiOutlineHeart },
  { key: 'addresses', label: 'Addresses', icon: HiOutlineLocationMarker },
  { key: 'settings', label: 'Settings', icon: HiOutlineCog },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const { items: wishlistItems } = useWishlistStore();

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center">
            <span className="text-xl font-bold text-black">JD</span>
          </div>
          <div>
            <h1 className="text-xl font-medium">John Doe</h1>
            <p className="text-sm text-gray-500">john@example.com</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                      activeTab === tab.key ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                    {tab.key === 'wishlist' && wishlistItems.length > 0 && (
                      <span className="ml-auto bg-[#D4AF37] text-black text-xs px-2 py-0.5 rounded-full">{wishlistItems.length}</span>
                    )}
                  </button>
                );
              })}
            </nav>
            <button className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 w-full mt-4 transition-colors">
              <HiOutlineLogout className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Order History</h2>
                <div className="space-y-4">
                  {[
                    { id: 'VORI-A1B2C3', date: 'May 10, 2026', status: 'delivered', total: 189000, items: 2 },
                    { id: 'VORI-D4E5F6', date: 'Apr 28, 2026', status: 'processing', total: 85000, items: 1 },
                    { id: 'VORI-G7H8I9', date: 'Apr 15, 2026', status: 'shipped', total: 245000, items: 3 },
                  ].map((order) => (
                    <div key={order.id} className="border border-gray-100 p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-gray-500">{order.date}</p>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-gray-500">{order.items} item(s) - {formatPrice(order.total)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 text-xs font-medium rounded-full status-${order.status}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                          <button className="text-sm text-[#D4AF37] hover:underline flex items-center gap-1">
                            View <HiOutlineChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">My Wishlist ({wishlistItems.length})</h2>
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-12">
                    <HiOutlineHeart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">Your wishlist is empty.</p>
                    <Link href="/fashion" className="btn-primary">Browse Products</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistItems.map((product) => (
                      <div key={product.id} className="group">
                        <Link href={`/fashion/${product.slug}`}>
                          <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                            <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="mt-2">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-sm text-[#D4AF37]">{formatPrice(product.salePrice || product.basePrice)}</p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Profile Information</h2>
                <div className="max-w-lg space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">First Name</label>
                      <input type="text" defaultValue="John" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                    </div>
                    <div>
                      <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Email</label>
                    <input type="email" defaultValue="john@example.com" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Phone</label>
                    <input type="tel" defaultValue="+234 800 000 0000" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Saved Addresses</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: 'Home', address: '123 Main Street, Victoria Island', city: 'Lagos', default: true },
                    { name: 'Office', address: '45 Marina Road', city: 'Lagos', default: false },
                  ].map((addr) => (
                    <div key={addr.name} className="border border-gray-100 p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{addr.name}</p>
                          <p className="text-sm text-gray-500 mt-1">{addr.address}</p>
                          <p className="text-sm text-gray-500">{addr.city}</p>
                        </div>
                        {addr.default && <span className="text-[10px] bg-gray-100 px-2 py-0.5 uppercase tracking-wider">Default</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h2 className="text-2xl font-heading mb-6">Account Settings</h2>
                <div className="max-w-lg space-y-6">
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Current Password</label>
                    <input type="password" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">New Password</label>
                    <input type="password" className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <button className="btn-primary">Update Password</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
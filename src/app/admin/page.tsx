'use client';

import { useState } from 'react';
import { HiOutlineChartBar, HiOutlineCube, HiOutlineShoppingCart, HiOutlineUsers, HiOutlineTag, HiOutlineBell, HiOutlineMenu, HiOutlineX, HiOutlineDotsHorizontal } from 'react-icons/hi';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

type AdminTab = 'dashboard' | 'products' | 'orders' | 'customers' | 'coupons';

const tabs: { key: AdminTab; label: string; icon: any }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: HiOutlineChartBar },
  { key: 'products', label: 'Products', icon: HiOutlineCube },
  { key: 'orders', label: 'Orders', icon: HiOutlineShoppingCart },
  { key: 'customers', label: 'Customers', icon: HiOutlineUsers },
  { key: 'coupons', label: 'Coupons', icon: HiOutlineTag },
];

const orders = [
  { id: 'VORI-A1B2C3', customer: 'Chioma Okafor', date: '2026-05-12', status: 'paid', total: 189000, items: 2 },
  { id: 'VORI-D4E5F6', customer: 'Emeka Obi', date: '2026-05-11', status: 'processing', total: 85000, items: 1 },
  { id: 'VORI-G7H8I9', customer: 'Amara Kalu', date: '2026-05-10', status: 'shipped', total: 245000, items: 3 },
  { id: 'VORI-J0K1L2', customer: 'Tunde Balogun', date: '2026-05-09', status: 'delivered', total: 125000, items: 1 },
  { id: 'VORI-M3N4O5', customer: 'Zainab Abdullah', date: '2026-05-08', status: 'pending', total: 55000, items: 2 },
];

const stats = [
  { label: 'Total Revenue', value: '₦2,450,000', change: '+12%' },
  { label: 'Total Orders', value: '156', change: '+8%' },
  { label: 'Active Products', value: String(products.length), change: '+3' },
  { label: 'Total Customers', value: '89', change: '+15%' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar toggle */}
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden fixed top-6 left-4 z-50 p-2 bg-black text-white rounded">
        {sidebarOpen ? <HiOutlineX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="p-6 border-b border-white/10">
          <h1 className="font-[family-name:var(--font-heading)] text-xl italic tracking-wider">
            VORI <span className="text-[#D4AF37] text-xs tracking-widest uppercase ml-2">Admin</span>
          </h1>
        </div>
        <nav className="p-4 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded transition-colors ${
                  activeTab === tab.key ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <p className="text-xs text-gray-500">Powered by FaiTech</p>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        <div className="p-6 lg:p-8 pt-20 lg:pt-8">
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-2xl font-heading mb-8">Dashboard</h1>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-white p-6 border border-gray-100">
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change} this month</p>
                  </div>
                ))}
              </div>

              {/* Recent orders */}
              <div className="bg-white border border-gray-100">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-medium">Recent Orders</h2>
                  <button className="text-sm text-[#D4AF37] hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-50 text-left text-xs text-gray-500 uppercase tracking-wider">
                        <th className="p-4 font-medium">Order</th>
                        <th className="p-4 font-medium">Customer</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium">Status</th>
                        <th className="p-4 font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="p-4 font-medium">{order.id}</td>
                          <td className="p-4 text-gray-600">{order.customer}</td>
                          <td className="p-4 text-gray-600">{order.date}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider status-${order.status}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-heading">Products</h1>
                <button className="btn-primary text-xs">+ Add Product</button>
              </div>
              <div className="bg-white border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-50 text-left text-xs text-gray-500 uppercase tracking-wider">
                        <th className="p-4 font-medium">Product</th>
                        <th className="p-4 font-medium">Category</th>
                        <th className="p-4 font-medium">Price</th>
                        <th className="p-4 font-medium">Stock</th>
                        <th className="p-4 font-medium">Sales</th>
                        <th className="p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-14 bg-gray-100 overflow-hidden">
                                <img src={product.images[0]?.url} alt="" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-medium">{product.name}</span>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600">{product.category}</td>
                          <td className="p-4">{formatPrice(product.basePrice)}</td>
                          <td className="p-4">
                            <span className={product.variants.reduce((s, v) => s + v.stock, 0) > 20 ? 'text-green-600' : 'text-red-600'}>
                              {product.variants.reduce((s, v) => s + v.stock, 0)} units
                            </span>
                          </td>
                          <td className="p-4 text-gray-600">{product.reviewCount}</td>
                          <td className="p-4">
                            <button className="text-gray-400 hover:text-black"><HiOutlineDotsHorizontal className="w-5 h-5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h1 className="text-2xl font-heading mb-6">Orders</h1>
              <div className="bg-white border border-gray-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-50 text-left text-xs text-gray-500 uppercase tracking-wider">
                        <th className="p-4 font-medium">Order</th>
                        <th className="p-4 font-medium">Customer</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium">Status</th>
                        <th className="p-4 font-medium">Total</th>
                        <th className="p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="p-4 font-medium">{order.id}</td>
                          <td className="p-4 text-gray-600">{order.customer}</td>
                          <td className="p-4 text-gray-600">{order.date}</td>
                          <td className="p-4">
                            <select defaultValue={order.status} className="text-xs border border-gray-200 px-2 py-1 rounded">
                              {['pending', 'paid', 'processing', 'shipped', 'delivered'].map((s) => (
                                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                          <td className="p-4">
                            <button className="text-[#D4AF37] text-xs hover:underline">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div>
              <h1 className="text-2xl font-heading mb-6">Customers</h1>
              <div className="bg-white border border-gray-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-50 text-left text-xs text-gray-500 uppercase tracking-wider">
                        <th className="p-4 font-medium">Name</th>
                        <th className="p-4 font-medium">Email</th>
                        <th className="p-4 font-medium">Orders</th>
                        <th className="p-4 font-medium">Total Spent</th>
                        <th className="p-4 font-medium">Joined</th>
                        <th className="p-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'Chioma Okafor', email: 'chioma@example.com', orders: 5, spent: 450000, joined: 'Jan 2026', active: true },
                        { name: 'Emeka Obi', email: 'emeka@example.com', orders: 3, spent: 210000, joined: 'Feb 2026', active: true },
                        { name: 'Amara Kalu', email: 'amara@example.com', orders: 8, spent: 680000, joined: 'Dec 2025', active: true },
                        { name: 'Tunde Balogun', email: 'tunde@example.com', orders: 2, spent: 125000, joined: 'Mar 2026', active: false },
                      ].map((customer) => (
                        <tr key={customer.email} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="p-4 font-medium">{customer.name}</td>
                          <td className="p-4 text-gray-600">{customer.email}</td>
                          <td className="p-4 text-gray-600">{customer.orders}</td>
                          <td className="p-4">{formatPrice(customer.spent)}</td>
                          <td className="p-4 text-gray-600">{customer.joined}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 text-[10px] font-medium uppercase ${customer.active ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                              {customer.active ? 'Active' : 'Blocked'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-heading">Coupons</h1>
                <button className="btn-primary text-xs">+ Create Coupon</button>
              </div>
              <div className="bg-white border border-gray-100">
                <div className="p-6 space-y-4">
                  {[
                    { code: 'VORI20', type: 'Percentage', value: '20%', min: '₦0', uses: '45/100', expires: 'Dec 31, 2026', active: true },
                    { code: 'WELCOME10', type: 'Percentage', value: '10%', min: '₦50,000', uses: '23/200', expires: 'Dec 31, 2026', active: true },
                    { code: 'FREESHIP', type: 'Fixed', value: '₦5,000', min: '₦100,000', uses: '12/50', expires: 'Jun 30, 2026', active: true },
                  ].map((coupon) => (
                    <div key={coupon.code} className="flex items-center justify-between p-4 border border-gray-100">
                      <div>
                        <p className="font-mono font-bold text-lg">{coupon.code}</p>
                        <p className="text-sm text-gray-500">{coupon.type} - {coupon.value} off (min: {coupon.min})</p>
                        <p className="text-xs text-gray-400">Uses: {coupon.uses} | Expires: {coupon.expires}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={coupon.active} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
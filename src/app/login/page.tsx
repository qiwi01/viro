'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('demo@vori.fashion');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo auth - redirect to account
    window.location.href = '/account';
  };

  return (
    <div className="min-h-screen pt-24 lg:pt-28 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl mb-2">Welcome Back</h1>
          <p className="text-gray-500 text-sm">Sign in to your Vori account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm"
              required
            />
          </div>
          <div>
            <label className="text-xs tracking-wider uppercase text-gray-500 mb-1 block" htmlFor="login-password">Password</label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-gray-200 focus:outline-none focus:border-black text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-black" />
              <span className="text-gray-500">Remember me</span>
            </label>
            <Link href="/forgot-password" className="text-[#D4AF37] hover:underline">Forgot Password?</Link>
          </div>
          <button type="submit" className="btn-primary w-full">Sign In</button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account? <Link href="/register" className="text-[#D4AF37] hover:underline">Create account</Link>
        </p>
      </div>
    </div>
  );
}
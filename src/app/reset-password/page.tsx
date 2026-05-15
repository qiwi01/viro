'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen pt-24 lg:pt-28 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl mb-2">Reset Password</h1>
          <p className="text-gray-500 text-sm">Enter your new password</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reset-pass" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">New Password</label>
            <input id="reset-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
          </div>
          <div>
            <label htmlFor="reset-confirm" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Confirm Password</label>
            <input id="reset-confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
          </div>
          <button type="submit" className="btn-primary w-full">Reset Password</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          <Link href="/login" className="text-[#D4AF37] hover:underline">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
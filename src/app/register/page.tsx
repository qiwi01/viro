'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/account';
  };

  return (
    <div className="min-h-screen pt-24 lg:pt-28 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl mb-2">Create Account</h1>
          <p className="text-gray-500 text-sm">Join the Vori community</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-first" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">First Name</label>
              <input id="reg-first" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
            </div>
            <div>
              <label htmlFor="reg-last" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Last Name</label>
              <input id="reg-last" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
            </div>
          </div>
          <div>
            <label htmlFor="reg-email" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Email</label>
            <input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
          </div>
          <div>
            <label htmlFor="reg-pass" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Password</label>
            <input id="reg-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
          </div>
          <button type="submit" className="btn-primary w-full">Create Account</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account? <Link href="/login" className="text-[#D4AF37] hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
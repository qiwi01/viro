'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiOutlineMail } from 'react-icons/hi';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-24 lg:pt-28 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-6 py-12">
        {sent ? (
          <div className="text-center">
            <HiOutlineMail className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
            <h1 className="font-heading text-3xl mb-4">Check Your Email</h1>
            <p className="text-gray-500 mb-8">We've sent a password reset link to {email}</p>
            <Link href="/login" className="btn-primary">Back to Login</Link>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h1 className="font-heading text-3xl md:text-4xl mb-2">Forgot Password</h1>
              <p className="text-gray-500 text-sm">Enter your email to receive a reset link</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="forgot-email" className="text-xs tracking-wider uppercase text-gray-500 mb-1 block">Email</label>
                <input id="forgot-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-black text-sm" />
              </div>
              <button type="submit" className="btn-primary w-full">Send Reset Link</button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-6">
              Remember your password? <Link href="/login" className="text-[#D4AF37] hover:underline">Sign in</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
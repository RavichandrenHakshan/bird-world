'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@birdworld.org');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
      } else {
        router.refresh();
      }
    } catch {
      setError('Unable to reach authentication endpoint.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-bg">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-950"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Bird World
          </Link>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-50 text-forest-800 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Protected CMS
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <img
              src="/logo/bird-world-logo.svg"
              alt="Bird World logo"
              width={40}
              height={40}
              className="rounded-xl"
            />
            <div>
              <h1 className="font-serif text-2xl font-bold text-forest-950">
                Admin Sign In
              </h1>
              <p className="text-xs text-forest-700">
                Bird World Editorial &amp; Species Management
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-forest-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="admin-input pl-9"
                placeholder="admin@birdworld.org"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-forest-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="admin-input pl-9"
                placeholder="Enter admin password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="admin-btn-primary w-full py-2.5 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              'Sign In to Dashboard'
            )}
          </button>
        </form>

        <div className="bg-sage-50 border border-forest-900/10 rounded-xl p-3.5 text-xs text-forest-800 space-y-1">
          <p className="font-bold text-forest-950">Default Development Credentials</p>
          <p>
            Email: <code className="font-mono bg-white px-1.5 py-0.5 rounded">admin@birdworld.org</code>
          </p>
          <p>
            Password: <code className="font-mono bg-white px-1.5 py-0.5 rounded">BirdWorld2026!</code>
          </p>
          <p className="text-[11px] text-forest-600 pt-1">
            Configure <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{' '}
            <code>AUTH_SECRET</code> in environment variables for production.
          </p>
        </div>
      </div>
    </div>
  );
}

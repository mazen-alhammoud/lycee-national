import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import heroImage from '../assets/weguide-image-2.png';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';

type View = 'signin' | 'forgot';

export default function SignIn() {
  const navigate = useNavigate();
  const { session, loading: authLoading } = useAuth();
  const [view, setView] = useState<View>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (authLoading) return null;
  if (session) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (view === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        setMessage('Check your email for a password reset link.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen" style={{ background: '#f8f9fc' }}>
      {/* Left — image panel */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 xl:p-16">
        <div className="relative w-full max-w-lg">
          {/* Framed image card */}
          <div
            className="overflow-hidden rounded-3xl border border-indigo-100 shadow-xl"
            style={{
              background: 'linear-gradient(135deg, #e0e7ff 0%, #ede9fe 50%, #ddd6fe 100%)',
            }}
          >
            <img
              src={heroImage}
              alt="Student waving"
              className="w-full object-cover"
              style={{ aspectRatio: '3 / 4' }}
            />
          </div>

          {/* Floating accent card */}
          <div
            className="absolute -bottom-4 -right-4 rounded-2xl border border-indigo-100 bg-white/90 px-5 py-3.5 shadow-lg backdrop-blur-sm"
          >
            <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">Lycée National</p>
            <p className="mt-0.5 text-sm font-medium text-gray-700">Empowering every student's journey.</p>
          </div>

          {/* Decorative dots behind frame */}
          <div
            className="absolute -top-6 -left-6 -z-10 h-32 w-32 rounded-2xl opacity-40"
            style={{
              backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 py-12 sm:px-12 lg:px-16 xl:px-24">
        {/* Logo + brand */}
        <Link to="/" className="mb-10 self-start">
          <img src={lyceeLogo} alt="Lycée National" className="h-20" />
        </Link>

        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-gray-900">
            {view === 'forgot' ? 'Reset your password' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {view === 'forgot'
              ? 'Enter your email and we\'ll send you a reset link.'
              : 'Sign in to your Lycée National account.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="si-email" className="mb-1.5 block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="si-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="you@example.com"
              />
            </div>

            {view === 'signin' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="si-password" className="text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => { setView('forgot'); setError(null); setMessage(null); }}
                    className="text-xs font-medium text-indigo-600 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="si-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Enter your password"
                />
              </div>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}
            {message && (
              <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-600">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3 font-semibold text-white transition hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50"
            >
              {loading
                ? 'Loading...'
                : view === 'forgot'
                  ? 'Send Reset Link'
                  : 'Sign In'}
            </button>

            {view === 'forgot' ? (
              <p className="text-center text-sm text-gray-500">
                <button
                  type="button"
                  onClick={() => { setView('signin'); setError(null); setMessage(null); }}
                  className="font-medium text-indigo-600 hover:underline"
                >
                  Back to sign in
                </button>
              </p>
            ) : (
              <p className="text-center text-sm text-gray-500">
                Don't have an account?{' '}
                <Link to="/create-account" className="font-medium text-indigo-600 hover:underline">
                  Create one
                </Link>
              </p>
            )}
          </form>
        </div>
        <footer className="mt-8 flex items-center justify-center gap-2 opacity-40">
          <span className="text-xs font-medium text-gray-500">Powered by</span>
          <img src={wgLogo} alt="WeGuide" className="h-3.5" />
        </footer>
      </div>
    </div>
  );
}

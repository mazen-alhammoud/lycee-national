import { useState, type FormEvent } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'signin' | 'signup';
  onClose: () => void;
  onSignIn: (email: string, password: string) => Promise<void>;
  onSignUp: (email: string, password: string) => Promise<void>;
  onForgotPassword: (email: string) => Promise<void>;
}

type View = 'signin' | 'signup' | 'forgot';

export default function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onSignIn,
  onSignUp,
  onForgotPassword,
}: AuthModalProps) {
  const [view, setView] = useState<View>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Sync initialMode when modal opens
  const prevOpen = useState(isOpen)[0];
  if (isOpen && !prevOpen) {
    setView(initialMode);
    setError(null);
    setMessage(null);
  }

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (view === 'forgot') {
        await onForgotPassword(email);
        setMessage('Check your email for a password reset link.');
      } else if (view === 'signup') {
        await onSignUp(email, password);
        setMessage('Check your email to confirm your account.');
      } else {
        await onSignIn(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const title =
    view === 'forgot'
      ? 'Reset Password'
      : view === 'signup'
        ? 'Create Account'
        : 'Sign In';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 transition hover:text-gray-600"
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <h2 className="mb-6 text-xl font-bold text-gray-900">{title}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="auth-email" className="mb-1 block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          {view !== 'forgot' && (
            <div>
              <label htmlFor="auth-password" className="mb-1 block text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-600">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 py-2.5 font-semibold text-white transition hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50"
          >
            {loading
              ? 'Loading...'
              : view === 'forgot'
                ? 'Send Reset Link'
                : view === 'signup'
                  ? 'Create Account'
                  : 'Sign In'}
          </button>
        </form>

        {/* Footer links */}
        <div className="mt-5 space-y-2 text-center text-sm text-gray-500">
          {view === 'signin' && (
            <>
              <p>
                <button onClick={() => setView('forgot')} className="text-indigo-600 hover:underline">
                  Forgot password?
                </button>
              </p>
              <p>
                Don't have an account?{' '}
                <button onClick={() => setView('signup')} className="text-indigo-600 hover:underline">
                  Sign up
                </button>
              </p>
            </>
          )}
          {view === 'signup' && (
            <p>
              Already have an account?{' '}
              <button onClick={() => setView('signin')} className="text-indigo-600 hover:underline">
                Sign in
              </button>
            </p>
          )}
          {view === 'forgot' && (
            <p>
              <button onClick={() => setView('signin')} className="text-indigo-600 hover:underline">
                Back to sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

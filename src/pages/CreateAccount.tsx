import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import type { AppRole } from '../types/database';
import heroImage from '../assets/weguide-image-1.png';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';

const ROLES: { value: Exclude<AppRole, 'admin'>; label: string; description: string; accent: string; icon: JSX.Element }[] = [
  {
    value: 'student',
    label: 'Student',
    description: 'Track your growth and build your path forward.',
    accent: '#6366f1',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
      </svg>
    ),
  },
  {
    value: 'parent',
    label: 'Parent',
    description: 'Stay informed on your child\'s development.',
    accent: '#a78bfa',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    value: 'counselor',
    label: 'Counselor',
    description: 'Guide students with data-driven evidence.',
    accent: '#06b6d4',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    value: 'school',
    label: 'School',
    description: 'Measure impact across your institution.',
    accent: '#f472b6',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="10" width="16" height="11" rx="1" />
        <path d="M12 3 2 10h20z" />
        <path d="M8 14v4M12 14v4M16 14v4" />
      </svg>
    ),
  },
];

type Step = 'role' | 'details';

export default function CreateAccount() {
  const { session, loading: authLoading } = useAuth();
  const [step, setStep] = useState<Step>('role');
  const [selectedRole, setSelectedRole] = useState<Exclude<AppRole, 'admin'> | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (authLoading) return null;
  if (session) return <Navigate to="/dashboard" replace />;

  function handleRoleSelect(role: Exclude<AppRole, 'admin'>) {
    setSelectedRole(role);
    setStep('details');
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: selectedRole,
            full_name: fullName || undefined,
          },
        },
      });
      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const selectedRoleData = ROLES.find((r) => r.value === selectedRole);

  return (
    <div className="flex min-h-screen" style={{ background: '#f8f9fc' }}>
      {/* Left — image panel */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 xl:p-16">
        <div className="relative w-full max-w-lg">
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

          <div className="absolute -bottom-4 -right-4 rounded-2xl border border-indigo-100 bg-white/90 px-5 py-3.5 shadow-lg backdrop-blur-sm">
            <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">Lycée National</p>
            <p className="mt-0.5 text-sm font-medium text-gray-700">Empowering every student's journey.</p>
          </div>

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
        <Link to="/" className="mb-10 self-start">
          <img src={lyceeLogo} alt="Lycée National" className="h-20" />
        </Link>

        <div className="w-full max-w-md">
          {success ? (
            <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
              <svg className="mx-auto mb-3 h-10 w-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <h2 className="text-lg font-semibold text-gray-900">Check your email</h2>
              <p className="mt-1 text-sm text-gray-600">
                We sent a confirmation link to <strong>{email}</strong>. Click the link to activate your account.
              </p>
              <Link
                to="/"
                className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
              >
                Back to home
              </Link>
            </div>
          ) : step === 'role' ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900">I am a...</h1>
              <p className="mt-2 text-sm text-gray-500">
                Select your role to get started.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {ROLES.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => handleRoleSelect(role.value)}
                    className="group flex flex-col items-center gap-2.5 rounded-2xl border-2 bg-white p-5 text-center transition hover:shadow-md"
                    style={{
                      borderColor: 'rgba(0,0,0,0.06)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = role.accent;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,0,0,0.06)';
                    }}
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        background: `${role.accent}12`,
                        color: role.accent,
                      }}
                    >
                      {role.icon}
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{role.label}</span>
                    <span className="text-xs leading-snug text-gray-500">{role.description}</span>
                  </button>
                ))}
              </div>

              <p className="mt-6 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/sign-in" className="font-medium text-indigo-600 hover:underline">
                  Sign in
                </Link>
              </p>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setStep('role')}
                className="mb-6 flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-900"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Change role
              </button>

              <div className="mb-6 flex items-center gap-3">
                {selectedRoleData && (
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      background: `${selectedRoleData.accent}12`,
                      color: selectedRoleData.accent,
                    }}
                  >
                    {selectedRoleData.icon}
                  </div>
                )}
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
                  <p className="text-sm text-gray-500">
                    Signing up as <span className="font-medium" style={{ color: selectedRoleData?.accent }}>{selectedRoleData?.label}</span>
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="ca-name" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Full name <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    id="ca-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label htmlFor="ca-email" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email address
                  </label>
                  <input
                    id="ca-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="ca-password" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    id="ca-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="At least 6 characters"
                  />
                </div>

                <div>
                  <label htmlFor="ca-confirm" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Confirm password
                  </label>
                  <input
                    id="ca-confirm"
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="Re-enter your password"
                  />
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3 font-semibold text-white transition hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>

                <p className="text-center text-sm text-gray-500">
                  Already have an account?{' '}
                  <Link to="/sign-in" className="font-medium text-indigo-600 hover:underline">
                    Sign in
                  </Link>
                </p>
              </form>
            </>
          )}
        </div>
        <footer className="mt-8 flex items-center justify-center gap-2 opacity-40">
          <span className="text-xs font-medium text-gray-500">Powered by</span>
          <img src={wgLogo} alt="WeGuide" className="h-3.5" />
        </footer>
      </div>
    </div>
  );
}

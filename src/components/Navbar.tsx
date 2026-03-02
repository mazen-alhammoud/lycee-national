import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';

interface NavbarProps {
  onSignIn: () => void;
}

export default function Navbar({ onSignIn }: NavbarProps) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: 'rgba(248, 249, 252, 0.75)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(99, 102, 241, 0.08)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src={lyceeLogo} alt="Lycée National" className="h-7" />
        <img src={wgLogo} alt="WeGuide" className="h-3.5 opacity-40" />
      </div>

      {/* Right side */}
      <button
        onClick={onSignIn}
        className="rounded-lg border border-indigo-200 bg-white px-4 py-1.5 text-sm font-semibold text-indigo-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm"
      >
        Sign In
      </button>
    </nav>
  );
}

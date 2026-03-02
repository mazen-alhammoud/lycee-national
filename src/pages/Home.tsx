import { Navigate, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import { useAuth } from '../hooks/useAuth';
import wgLogo from '../assets/weguide-logo.svg';

export default function Home() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();

  if (loading) return null;

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  const openSignIn = () => navigate('/sign-in');
  const openSignUp = () => navigate('/create-account');

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      <Navbar onSignIn={openSignIn} />
      <HeroSection onSignIn={openSignIn} onCreateAccount={openSignUp} />
      <footer className="sd-powered-footer sd-powered-footer--fixed">
        <span>Powered by</span>
        <img src={wgLogo} alt="WeGuide" />
      </footer>
    </div>
  );
}

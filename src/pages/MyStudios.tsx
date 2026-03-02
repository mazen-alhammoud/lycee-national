import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import './StudentDashboard.css';
import des603Cover from '../assets/DES 603.png';
import eng601Cover from '../assets/ENG 601.webp';
import eng603Cover from '../assets/ENG 603.avif';
import eth601Cover from '../assets/ETH 601.jpg';

const AGE_BANDS = ['All', '12–13', '14–15'] as const;
type AgeBandFilter = typeof AGE_BANDS[number];

const PREVIOUS_STUDIOS = [
  // ── Age 12–13 ──
  // Creative Design (3)
  { code: 'CRE 101', title: 'Redesign Your Dream Room: Make It Work for You', hours: 3, domain: 'Spatial & Environmental Design', ageBand: '12–13' as const },
  { code: 'CRE 102', title: 'Design to Reduce Friction: How Products Are Made to Work Better', hours: 3, domain: 'Product & Industrial Design', ageBand: '12–13' as const },
  { code: 'CRE 201', title: 'Design for Someone Else: Make a Product Work Better for a Real User', hours: 3, domain: 'Human-Centered Product Design', ageBand: '12–13' as const },
  // Systems & Critical Thinking (3)
  { code: 'SYS 101', title: 'Crack the Smart Safe: How Hidden Systems Decide', hours: 3, domain: 'Computational & Algorithmic Systems', ageBand: '12–13' as const },
  { code: 'SYS 102', title: 'First on the Scene: How the Human Body Responds in Emergencies', hours: 3, domain: 'Biological & Healthcare Systems', ageBand: '12–13' as const },
  { code: 'SYS 201', title: 'Build a Tower That Refuses to Fall', hours: 3, domain: 'Structural & Mechanical Systems', ageBand: '12–13' as const },
  // Social Collaboration (3)
  { code: 'SOC 101', title: 'Debate & Dialogue: Learning to Argue Productively and Respectfully', hours: 3, domain: 'Structured Debate & Listening', ageBand: '12–13' as const },
  { code: 'SOC 102', title: 'Who Decides At the Trivia? How Groups Make Choices', hours: 3, domain: 'Group Decision-Making', ageBand: '12–13' as const },
  { code: 'SOC 201', title: 'Negotiation Lab: Finding Solutions When People Want Different Things', hours: 3, domain: 'Negotiation & Compromise', ageBand: '12–13' as const },
  // Mental & Physical Wellbeing (3)
  { code: 'WELL 101', title: 'Move Smarter: How the Body Performs and Recovers', hours: 3, domain: 'Physical Wellbeing & Performance', ageBand: '12–13' as const },
  { code: 'WELL 102', title: 'Train the Mind: Focus, Pressure, and Mental Reset', hours: 3, domain: 'Mental Wellbeing & Cognitive Regulation', ageBand: '12–13' as const },
  { code: 'WELL 201', title: 'Game Ready: How Athletes Prepare and Recover to Perform Better', hours: 3, domain: 'Performance Preparation & Recovery', ageBand: '12–13' as const },
  // Identity Development (2)
  { code: 'ID 101', title: 'Why Do We Admire Them? Breaking Down Idols and Role Models', hours: 3, domain: 'Values, Traits & Identity Modeling', ageBand: '12–13' as const },
  { code: 'ID 102', title: 'Built, Not Born: How Qualities Are Developed Over Time', hours: 3, domain: 'Trait Development & Growth', ageBand: '12–13' as const },
  // AI & Digital Literacy (2)
  { code: 'AI 101', title: 'Why Does My Feed Know Me So Well?', hours: 3, domain: 'Algorithms & Recommendation Logic', ageBand: '12–13' as const },
  { code: 'AI 102', title: 'What the Internet Remembers: Data, Identity, and Online Safety', hours: 3, domain: 'Data Ethics & Online Safety', ageBand: '12–13' as const },

  // ── Age 14–15 ──
  // Creative Expression (3)
  { code: 'CRE 301', title: 'Design a School Event Poster Students and Parents Can\'t Ignore', hours: 3, domain: 'Visual Communication & Design Systems', ageBand: '14–15' as const },
  { code: 'CRE 401', title: 'Redesign Your Favorite Restaurant or Cafe', hours: 3, domain: 'Graphic Design & Visual Identity', ageBand: '14–15' as const },
  { code: 'CRE 402', title: 'Design Your Fashion Collection for Summer 2027', hours: 3, domain: 'Fashion Design & Wearable Design', ageBand: '14–15' as const },
  // Systems & Critical Thinking (3)
  { code: 'SYS 301', title: 'Build a Robot That Can Think Its Way Through a Maze', hours: 3, domain: 'Robotics & Algorithmic Logic', ageBand: '14–15' as const },
  { code: 'SYS 401', title: 'Trick the Brain Lab: 8 Experiments That Reveal How Thinking Really Works', hours: 3, domain: 'Cognitive Science & Decision-Making', ageBand: '14–15' as const },
  { code: 'SYS 402', title: 'Ring the Bell: Build a Machine That Never Misses Its Target', hours: 3, domain: 'Mechanical Engineering & Reliability', ageBand: '14–15' as const },
  // Social Collaboration (3)
  { code: 'SOC 301', title: 'Make It Matter: Turn a Social Cause Into Action', hours: 3, domain: 'Civic Communication & Collective Action', ageBand: '14–15' as const },
  { code: 'SOC 401', title: 'Find the Deal: Negotiation When Everyone Wants Something Different', hours: 3, domain: 'Negotiation & Mutual Gain', ageBand: '14–15' as const },
  { code: 'SOC 402', title: 'Speak So People Listen: Public Speaking With Purpose', hours: 3, domain: 'Public Speaking & Audience Engagement', ageBand: '14–15' as const },
  // Mental & Physical Wellbeing (3)
  { code: 'WELL 301', title: 'Body Meets Mind: How Movement, Breathing, and Posture Shape Performance', hours: 3, domain: 'Body-Mind Connection & Regulation', ageBand: '14–15' as const },
  { code: 'WELL 302', title: 'Regulate the Pressure: Focus, Calm, and Control', hours: 3, domain: 'Stress Regulation & Performance', ageBand: '14–15' as const },
  { code: 'WELL 401', title: 'Fuel the System: Nutrition for Energy, Focus, and Recovery', hours: 3, domain: 'Nutrition & Energy Systems', ageBand: '14–15' as const },
  // Identity Development (2)
  { code: 'ID 301', title: 'Identity in Action: How Choices Shape Who You Become', hours: 3, domain: 'Values, Roles & Identity Process', ageBand: '14–15' as const },
  { code: 'ID 302', title: 'Standing Your Ground: Identity, Peer Pressure & Bullying', hours: 3, domain: 'Boundaries, Agency & Values-in-Action', ageBand: '14–15' as const },
  // AI & Digital Literacy (2)
  { code: 'AI 301', title: 'Your Digital Shadow: Identity, Deepfakes & Online Responsibility', hours: 3, domain: 'Digital Identity & Data Ethics', ageBand: '14–15' as const },
  { code: 'AI 401', title: 'Talking to Machines: How AI Thinks, Responds, and Gets It Wrong', hours: 3, domain: 'AI Systems Literacy & Judgment', ageBand: '14–15' as const },
];

const CURRENT_STUDIOS = [
  {
    code: 'DES 603',
    title: 'Redesign Instagram or TikTok So It Works Better',
    image: des603Cover,
    weeks: 8,
    progress: 45,
    domain: 'Design What People Love',
  },
  {
    code: 'ENG 601',
    title: 'Engineer a Robot That Cleans the Floor Alone',
    image: eng601Cover,
    weeks: 10,
    progress: 30,
    domain: 'Engineer the World',
  },
  {
    code: 'ENG 603',
    title: 'Build a Wearable That Understands the Human Body',
    image: eng603Cover,
    weeks: 8,
    progress: 60,
    domain: 'Engineer the World',
  },
  {
    code: 'ETH 601',
    title: 'Right or Wrong? Deciding the Hard Cases of Modern Life',
    image: eth601Cover,
    weeks: 8,
    progress: 15,
    domain: 'Power, Law & Changing Society',
  },
];

function getInitials(fullName: string | null, email: string | undefined): string {
  if (fullName) {
    const parts = fullName.trim().split(/\s+/);
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  return email?.[0]?.toUpperCase() ?? '?';
}

export default function MyStudios() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const [ageBandFilter, setAgeBandFilter] = useState<AgeBandFilter>('All');

  const filteredPrevious = ageBandFilter === 'All'
    ? PREVIOUS_STUDIOS
    : PREVIOUS_STUDIOS.filter(s => s.ageBand === ageBandFilter);

  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);

  return (
    <div className="sd-layout">
      {/* ── Top bar ── */}
      <header className="sd-topbar">
        <img src={lyceeLogo} alt="Lycée National" className="h-7" />
        <div className="sd-topbar__right">
          <div className="sd-avatar">{initials}</div>
          <button
            onClick={handleSignOut}
            className="sd-signout-btn"
            title="Sign out"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </header>

      {/* ── Floating sidebar ── */}
      <aside className="sd-sidebar">
        <div className="sd-sidebar__nav">
          <button className={`sd-nav-item ${isActive('/dashboard') ? 'sd-nav-item--active' : ''}`} data-tooltip="Dashboard" onClick={() => navigate('/dashboard')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button className={`sd-nav-item ${isActive('/my-studios') ? 'sd-nav-item--active' : ''}`} data-tooltip="My Studios" onClick={() => navigate('/my-studios')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </button>
          <button className={`sd-nav-item ${isActive('/explore-studios') ? 'sd-nav-item--active' : ''}`} data-tooltip="Explore Studios" onClick={() => navigate('/explore-studios')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className={`sd-nav-item ${isActive('/growth') ? 'sd-nav-item--active' : ''}`} data-tooltip="Growth" onClick={() => navigate('/growth')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </button>
          <button className={`sd-nav-item ${isActive('/portfolio') ? 'sd-nav-item--active' : ''}`} data-tooltip="Portfolio" onClick={() => navigate('/portfolio')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </button>
          <button className={`sd-nav-item ${isActive('/insights') ? 'sd-nav-item--active' : ''}`} data-tooltip="Insights" onClick={() => navigate('/insights')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18h6" />
              <path d="M10 22h4" />
              <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
            </svg>
          </button>
          <button className="sd-nav-item" data-tooltip="Settings">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </div>

        <div className="sd-sidebar__spacer" />

        <button
          className="sd-nav-item sd-nav-item--danger"
          data-tooltip="Sign out"
          onClick={handleSignOut}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </aside>

      {/* ── Main content ── */}
      <main className="sd-main">
        <h1 className="ms-page-title">My Studios</h1>

        {/* ── Current Studios ── */}
        <section className="ms-section">
          <div className="ms-section-header">
            <h2 className="ms-section-title">Current Studios</h2>
            <span className="ms-section-badge">Active</span>
          </div>
          <div className="ms-grid">
            {CURRENT_STUDIOS.map(studio => (
              <div
                key={studio.code}
                className="ms-card"
                onClick={() => studio.code === 'ENG 603' ? navigate('/studio/eng-603') : undefined}
                style={{ cursor: studio.code === 'ENG 603' ? 'pointer' : 'default' }}
              >
                <div className="ms-card-cover">
                  <div
                    className="ms-card-cover-img"
                    style={{ backgroundImage: `url(${studio.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                  />
                  <span className="ms-card-code">{studio.code}</span>
                </div>
                <div className="ms-card-body">
                  <span className="ms-card-domain">{studio.domain}</span>
                  <h3 className="ms-card-title">{studio.title}</h3>
                  <div className="ms-card-progress">
                    <div className="ms-card-progress-meta">
                      <span>Progress</span>
                      <span>{studio.progress}%</span>
                    </div>
                    <div className="ms-card-progress-track">
                      <div className="ms-card-progress-fill" style={{ width: `${studio.progress}%` }} />
                    </div>
                  </div>
                  <span className="ms-card-weeks">{studio.weeks} weeks</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Previous Studios ── */}
        <section className="ms-section">
          <div className="ms-section-header">
            <h2 className="ms-section-title">Previous Studios</h2>
            <span className="ms-section-badge ms-section-badge--muted">Completed</span>
            <div className="ms-age-filters">
              {AGE_BANDS.map(band => (
                <button
                  key={band}
                  className={`ms-age-chip ${ageBandFilter === band ? 'ms-age-chip--active' : ''}`}
                  onClick={() => setAgeBandFilter(band)}
                >
                  {band === 'All' ? 'All ages' : `Age ${band}`}
                </button>
              ))}
            </div>
          </div>
          <div className="ms-grid">
            {filteredPrevious.map(studio => (
              <div key={studio.code} className="ms-card ms-card--completed">
                <div className="ms-card-body">
                  <div className="ms-card-completed-row">
                    <span className="ms-card-code-inline">{studio.code}</span>
                    <span className="ms-card-completed-badge-inline">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Completed
                    </span>
                  </div>
                  <span className="ms-card-domain">{studio.domain}</span>
                  <h3 className="ms-card-title">{studio.title}</h3>
                  <span className="ms-card-weeks">{studio.hours} hours</span>
                </div>
              </div>
            ))}
          </div>
        </section>
        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

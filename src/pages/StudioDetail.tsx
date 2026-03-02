import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import { STUDIO, WEEKS, type Week } from '../data/eng603';
import './StudentDashboard.css';
import './StudioDetail.css';

/* ══════════════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════════════ */

function getInitials(fullName: string | null, email: string | undefined): string {
  if (fullName) {
    const parts = fullName.trim().split(/\s+/);
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  return email?.[0]?.toUpperCase() ?? '?';
}

function WeekStatusIcon({ status }: { status: Week['status'] }) {
  if (status === 'completed') {
    return (
      <div className="sd-week-status sd-week-status--done">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    );
  }
  if (status === 'current') {
    return (
      <div className="sd-week-status sd-week-status--current">
        <div className="sd-week-status-dot" />
      </div>
    );
  }
  return (
    <div className="sd-week-status sd-week-status--locked">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN
   ══════════════════════════════════════════════════════════════════ */

export default function StudioDetail() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedWeek, setExpandedWeek] = useState<number | null>(5);

  const handleSignOut = async () => { await signOut(); navigate('/'); };
  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);

  const completedWeeks = WEEKS.filter(w => w.status === 'completed').length;

  return (
    <div className="sd-layout">
      {/* ── Top bar ── */}
      <header className="sd-topbar">
        <img src={lyceeLogo} alt="Lycée National" className="h-7" />
        <div className="sd-topbar__right">
          <div className="sd-avatar">{initials}</div>
          <button onClick={handleSignOut} className="sd-signout-btn" title="Sign out">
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

        <button className="sd-nav-item sd-nav-item--danger" data-tooltip="Sign out" onClick={handleSignOut}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </aside>

      {/* ── Main content ── */}
      <main className="sd-main">
        <button className="sd-back" onClick={() => navigate('/my-studios')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to My Studios
        </button>

        {/* ── Hero ── */}
        <div className="sd-hero">
          <div className="sd-hero-cover" style={{ backgroundImage: `url(${STUDIO.image})` }} />
          <div className="sd-hero-overlay" />
          <div className="sd-hero-content">
            <div className="sd-hero-badges">
              <span className="sd-hero-badge">{STUDIO.code}</span>
              <span className="sd-hero-badge sd-hero-badge--dim">{STUDIO.dimension}</span>
            </div>
            <h1 className="sd-hero-title">{STUDIO.title}</h1>
            <div className="sd-hero-meta">
              <span>{STUDIO.domain}</span>
              <span className="sd-hero-meta-sep" />
              <span>{STUDIO.format}</span>
              <span className="sd-hero-meta-sep" />
              <span>{STUDIO.weeks} weeks</span>
            </div>
          </div>
        </div>

        {/* ── Two-column layout ── */}
        <div className="sd-detail-grid">
          {/* Left column — weeks */}
          <div className="sd-detail-main">
            <h2 className="sd-detail-section-title">Weekly Modules</h2>

            <div className="sd-weeks">
              {WEEKS.map((week) => {
                const isExpanded = expandedWeek === week.number;
                return (
                  <div
                    key={week.number}
                    className={`sd-week ${week.status === 'locked' ? 'sd-week--locked' : ''} ${isExpanded ? 'sd-week--expanded' : ''}`}
                  >
                    <button
                      className="sd-week-header"
                      onClick={() => setExpandedWeek(isExpanded ? null : week.number)}
                    >
                      <WeekStatusIcon status={week.status} />
                      <div className="sd-week-info">
                        <span className="sd-week-number">Week {week.number}</span>
                        <span className="sd-week-title">{week.title}</span>
                      </div>
                      <svg
                        className={`sd-week-chevron ${isExpanded ? 'sd-week-chevron--open' : ''}`}
                        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {isExpanded && (
                      <div className="sd-week-body">
                        <p className="sd-week-desc">{week.description}</p>
                        <button
                          className="sd-week-open-btn"
                          onClick={(e) => { e.stopPropagation(); navigate(`/studio/eng-603/week/${week.number}`); }}
                        >
                          Open Week {week.number}
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column — sidebar info */}
          <aside className="sd-detail-aside">
            <div className="sd-aside-card">
              <h3 className="sd-aside-card-title">Your Progress</h3>
              <div className="sd-aside-progress-ring-wrap">
                <svg viewBox="0 0 100 100" className="sd-aside-progress-ring">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="6" />
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke="#6366f1" strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - STUDIO.progress / 100)}`}
                    transform="rotate(-90 50 50)"
                    className="sd-aside-progress-ring-fill"
                  />
                </svg>
                <div className="sd-aside-progress-center">
                  <span className="sd-aside-progress-value">{STUDIO.progress}%</span>
                </div>
              </div>
              <div className="sd-aside-progress-meta">
                <span>{completedWeeks} of {STUDIO.weeks} weeks completed</span>
              </div>
            </div>

            <div className="sd-aside-card">
              <h3 className="sd-aside-card-title">About This Studio</h3>
              <p className="sd-aside-desc">{STUDIO.description}</p>
              <div className="sd-aside-details">
                <div className="sd-aside-detail-row">
                  <span className="sd-aside-detail-label">Format</span>
                  <span className="sd-aside-detail-value">{STUDIO.format}</span>
                </div>
                <div className="sd-aside-detail-row">
                  <span className="sd-aside-detail-label">Duration</span>
                  <span className="sd-aside-detail-value">{STUDIO.weeks} weeks</span>
                </div>
                <div className="sd-aside-detail-row">
                  <span className="sd-aside-detail-label">Dimension</span>
                  <span className="sd-aside-detail-value">{STUDIO.dimension}</span>
                </div>
              </div>
            </div>

            <div className="sd-aside-card">
              <h3 className="sd-aside-card-title">Learning Outcomes</h3>
              <ul className="sd-aside-outcomes">
                {STUDIO.outcomes.map((outcome, i) => (
                  <li key={i} className="sd-aside-outcome">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import {
  MAJOR_FITS,
  UNIVERSITY_FITS,
  COUNSELOR_ACTIONS,
  QUALITATIVE_NOTES,
  type MajorFit,
} from '../data/insightsData';
import './StudentDashboard.css';
import './Insights.css';

/* ── Helpers ── */

function getInitials(fullName: string | null, email: string | undefined): string {
  if (fullName) {
    const parts = fullName.trim().split(/\s+/);
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  return email?.[0]?.toUpperCase() ?? '?';
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/* ── FitRing SVG ── */

function FitRing({ fit, color, size = 72 }: { fit: number; color: string; size?: number }) {
  const strokeW = 6;
  const r = (size - strokeW) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (fit / 100) * circumference;

  return (
    <svg width={size} height={size} className="ins-fit-ring">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={`${color}15`}
        strokeWidth={strokeW}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeW}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="central"
        className="ins-fit-ring-text"
        fill={color}
      >
        {fit}%
      </text>
    </svg>
  );
}

/* ── Priority helpers ── */

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#ef4444' },
  medium: { label: 'Medium', color: '#f59e0b' },
  low: { label: 'Low', color: '#6b7280' },
};

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: '#9ca3af' },
  'in-progress': { label: 'In Progress', color: '#f59e0b' },
  completed: { label: 'Completed', color: '#059669' },
};

const TYPE_CONFIG = {
  reach: { label: 'Reach', color: '#ef4444' },
  match: { label: 'Match', color: '#f59e0b' },
  safety: { label: 'Safety', color: '#059669' },
};

/* ── Major Fit Card ── */

function MajorFitCard({ major }: { major: MajorFit }) {
  return (
    <div className="ins-major-card" style={{ '--major-color': major.color } as React.CSSProperties}>
      <div className="ins-major-top">
        <FitRing fit={major.fit} color={major.color} />
        <div className="ins-major-info">
          <h3 className="ins-major-name">{major.name}</h3>
          <span className={`ins-tier ins-tier--${major.tier}`}>
            {major.tier === 'strong' ? 'Strong Fit' : 'Emerging Fit'}
          </span>
        </div>
      </div>
      <ul className="ins-major-reasons">
        {major.reasons.map((r, i) => (
          <li key={i} className="ins-major-reason">
            <span className="ins-reason-dot" style={{ background: major.color }} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Main Page ── */

export default function Insights() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);
  const handleSignOut = async () => { await signOut(); navigate('/'); };

  const strongFits = MAJOR_FITS.filter(m => m.tier === 'strong');
  const emergingFits = MAJOR_FITS.filter(m => m.tier === 'emerging');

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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
          </button>
          <button className={`sd-nav-item ${isActive('/my-studios') ? 'sd-nav-item--active' : ''}`} data-tooltip="My Studios" onClick={() => navigate('/my-studios')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
          </button>
          <button className={`sd-nav-item ${isActive('/explore-studios') ? 'sd-nav-item--active' : ''}`} data-tooltip="Explore Studios" onClick={() => navigate('/explore-studios')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          </button>
          <button className={`sd-nav-item ${isActive('/growth') ? 'sd-nav-item--active' : ''}`} data-tooltip="Growth" onClick={() => navigate('/growth')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
          </button>
          <button className={`sd-nav-item ${isActive('/portfolio') ? 'sd-nav-item--active' : ''}`} data-tooltip="Portfolio" onClick={() => navigate('/portfolio')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
          </button>
          <button className={`sd-nav-item ${isActive('/insights') ? 'sd-nav-item--active' : ''}`} data-tooltip="Insights" onClick={() => navigate('/insights')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>
          </button>
          <button className="sd-nav-item" data-tooltip="Settings">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
          </button>
        </div>
        <div className="sd-sidebar__spacer" />
        <button className="sd-nav-item sd-nav-item--danger" data-tooltip="Sign out" onClick={handleSignOut}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
        </button>
      </aside>

      {/* ── Main content ── */}
      <main className="sd-main">
        {/* Header */}
        <div className="ins-header">
          <h1 className="ins-title">Insights</h1>
          <p className="ins-subtitle">Personalized recommendations and advisor observations for {fullName ?? user?.email ?? 'you'}</p>
        </div>

        {/* ── Major Fit Analysis ── */}
        <section className="ins-section">
          <h2 className="ins-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
            Major Fit Analysis
          </h2>

          {/* Strong Fits */}
          <div className="ins-tier-label">
            <span className="ins-tier-dot ins-tier-dot--strong" />
            Strong Fit
          </div>
          <div className="ins-major-grid">
            {strongFits.map(m => <MajorFitCard key={m.id} major={m} />)}
          </div>

          {/* Emerging Fits */}
          <div className="ins-tier-label ins-tier-label--mt">
            <span className="ins-tier-dot ins-tier-dot--emerging" />
            Emerging Fit
          </div>
          <div className="ins-major-grid">
            {emergingFits.map(m => <MajorFitCard key={m.id} major={m} />)}
          </div>
        </section>

        {/* ── University Recommendations ── */}
        <section className="ins-section">
          <h2 className="ins-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" /></svg>
            University Recommendations
          </h2>
          <div className="ins-uni-grid">
            {UNIVERSITY_FITS.map(u => {
              const t = TYPE_CONFIG[u.type];
              return (
                <div key={u.id} className="ins-uni-card">
                  <div className="ins-uni-top">
                    <div className="ins-uni-badge" style={{ background: u.color }}>{u.name.charAt(0)}</div>
                    <div className="ins-uni-info">
                      <h3 className="ins-uni-name">{u.name}</h3>
                      <span className="ins-uni-location">{u.location}</span>
                    </div>
                    <span className="ins-uni-type" style={{ color: t.color, background: `${t.color}12` }}>{t.label}</span>
                  </div>
                  <div className="ins-uni-bar-wrap">
                    <div className="ins-uni-bar-track">
                      <div className="ins-uni-bar-fill" style={{ width: `${u.fit}%`, background: u.color }} />
                    </div>
                    <span className="ins-uni-pct" style={{ color: u.color }}>{u.fit}%</span>
                  </div>
                  <div className="ins-uni-programs">
                    {u.programs.map(p => (
                      <span key={p} className="ins-uni-program">{p}</span>
                    ))}
                  </div>
                  {u.note && (
                    <div className="ins-uni-note">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                      <span>{u.note}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Counselor Action Items ── */}
        <section className="ins-section">
          <h2 className="ins-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
            Action Items
          </h2>
          <div className="ins-actions">
            {COUNSELOR_ACTIONS.map(a => {
              const p = PRIORITY_CONFIG[a.priority];
              const s = STATUS_CONFIG[a.status];
              return (
                <div key={a.id} className="ins-action-card">
                  <div className="ins-action-priority" style={{ background: p.color }} />
                  <div className="ins-action-body">
                    <div className="ins-action-header">
                      <h3 className="ins-action-title">{a.title}</h3>
                      <div className="ins-action-badges">
                        <span className="ins-action-badge" style={{ color: p.color, background: `${p.color}12` }}>{p.label}</span>
                        <span className="ins-action-badge" style={{ color: s.color, background: `${s.color}12` }}>{s.label}</span>
                      </div>
                    </div>
                    <p className="ins-action-desc">{a.description}</p>
                    <span className="ins-action-domain">{a.domain}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Qualitative Notes ── */}
        <section className="ins-section">
          <h2 className="ins-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            Team Notes
          </h2>
          <div className="ins-notes-grid">
            {QUALITATIVE_NOTES.map(n => (
              <div key={n.id} className="ins-note-card">
                <div className="ins-note-quote">
                  <svg className="ins-note-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity="0.15"><path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4" /><path d="M20 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4" /></svg>
                  <p className="ins-note-text">{n.quote}</p>
                </div>
                <div className="ins-note-footer">
                  <div className="ins-note-author-info">
                    <span className="ins-note-author">{n.author}</span>
                    <span className="ins-note-role">{n.role}</span>
                  </div>
                  <span className="ins-note-date">{formatDate(n.date)}</span>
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

import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import { MOCK_STUDENT_PROFILE } from '../data/mockGrowthData';
import { DOMAIN_META, DOMAIN_CODES, type DomainCode } from '../data/growthFramework';
import { ACHIEVEMENTS, TIMELINE, type Achievement, type TimelineEventType } from '../data/portfolioData';
import { MAJOR_FITS, UNIVERSITY_FITS, COUNSELOR_ACTIONS } from '../data/insightsData';
import './StudentDashboard.css';

// ═══════════════════════════════════════════════════════════════════════
//  Data (inline — duplicated from MyStudios for isolation)
// ═══════════════════════════════════════════════════════════════════════

const CURRENT_STUDIOS = [
  { code: 'DES 603', title: 'Redesign Instagram or TikTok So It Works Better', weeks: 8, progress: 45, domain: 'Design What People Love' },
  { code: 'ENG 601', title: 'Engineer a Robot That Cleans the Floor Alone', weeks: 10, progress: 30, domain: 'Engineer the World' },
  { code: 'ENG 603', title: 'Build a Wearable That Understands the Human Body', weeks: 8, progress: 60, domain: 'Engineer the World' },
  { code: 'ETH 601', title: 'Right or Wrong? Deciding the Hard Cases of Modern Life', weeks: 8, progress: 15, domain: 'Power, Law & Changing Society' },
];

const TIMELINE_COLORS: Record<TimelineEventType, string> = {
  submission: '#6366f1',
  quiz: '#f59e0b',
  'peer-review': '#06b6d4',
  milestone: '#059669',
  badge: '#8b5cf6',
  presentation: '#f97316',
};

const PRIORITY_COLORS: Record<string, string> = { high: '#ef4444', medium: '#f59e0b', low: '#6b7280' };

// ═══════════════════════════════════════════════════════════════════════
//  Helpers
// ═══════════════════════════════════════════════════════════════════════

function getSalutation(): { text: string; emoji: string } {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: 'Good morning', emoji: '☀️' };
  if (hour >= 12 && hour < 17) return { text: 'Good afternoon', emoji: '🌤️' };
  if (hour >= 17 && hour < 21) return { text: 'Good evening', emoji: '🌅' };
  return { text: 'Good night', emoji: '🌙' };
}

function getDisplayName(fullName: string | null, email: string | undefined): string {
  if (fullName) return fullName.split(' ')[0];
  if (email) return email.split('@')[0];
  return 'there';
}

function getInitials(fullName: string | null, email: string | undefined): string {
  if (fullName) {
    const parts = fullName.trim().split(/\s+/);
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  return email?.[0]?.toUpperCase() ?? '?';
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ═══════════════════════════════════════════════════════════════════════
//  SVG Micro-Components
// ═══════════════════════════════════════════════════════════════════════

function OvMiniSignature() {
  const sig = MOCK_STUDENT_PROFILE.synthesis.capabilitySignature;
  const BAR_W = 14;
  const GAP = 6;
  const MAX_H = 44;
  const W = DOMAIN_CODES.length * (BAR_W + GAP) - GAP;

  return (
    <svg width={W} height={MAX_H + 16} viewBox={`0 0 ${W} ${MAX_H + 16}`}>
      {DOMAIN_CODES.map((code, i) => {
        const x = i * (BAR_W + GAP);
        const h = (sig[code] / 100) * MAX_H;
        const y = MAX_H - h;
        const color = DOMAIN_META[code].color;
        return (
          <g key={code}>
            <rect x={x} y={y} width={BAR_W} height={h} rx={4} fill={color} opacity={0.75} />
            <text x={x + BAR_W / 2} y={MAX_H + 12} textAnchor="middle" fontSize="7" fontWeight="700" fill={color}>{sig[code]}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Radar Chart ──────────────────────────────────────────────────────

const RAD_S = 220;
const RAD_CX = RAD_S / 2;
const RAD_CY = RAD_S / 2;
const RAD_R = 80;

function radarPt(i: number, value: number, total: number): [number, number] {
  const angle = (2 * Math.PI * i) / total - Math.PI / 2;
  const dist = (value / 100) * RAD_R;
  return [RAD_CX + dist * Math.cos(angle), RAD_CY + dist * Math.sin(angle)];
}

function OvRadarChart() {
  const values = MOCK_STUDENT_PROFILE.synthesis.capabilitySignature;
  const codes = DOMAIN_CODES;
  const n = codes.length;

  const rings = [25, 50, 75, 100];
  const gridRings = rings.map(r => {
    const pts = Array.from({ length: n }, (_, i) => radarPt(i, r, n));
    return pts.map(p => `${p[0]},${p[1]}`).join(' ');
  });
  const axes = codes.map((_, i) => radarPt(i, 100, n));
  const dataPoints = codes.map((c, i) => radarPt(i, values[c], n));
  const dataPoly = dataPoints.map(p => `${p[0]},${p[1]}`).join(' ');
  const labelPts = codes.map((_, i) => radarPt(i, 120, n));

  return (
    <svg width="100%" viewBox={`0 0 ${RAD_S} ${RAD_S}`} preserveAspectRatio="xMidYMid meet">
      {gridRings.map((pts, i) => (
        <polygon key={i} points={pts} fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
      ))}
      {axes.map((pt, i) => (
        <line key={i} x1={RAD_CX} y1={RAD_CY} x2={pt[0]} y2={pt[1]} stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
      ))}
      <polygon points={dataPoly} fill="rgba(99,102,241,0.12)" stroke="#6366f1" strokeWidth="2" strokeLinejoin="round" />
      {dataPoints.map((pt, i) => (
        <circle key={i} cx={pt[0]} cy={pt[1]} r="4.5" fill="#fff" stroke={DOMAIN_META[codes[i]].color} strokeWidth="2.5" />
      ))}
      {labelPts.map((pt, i) => (
        <g key={i}>
          <text x={pt[0]} y={pt[1] - 2} textAnchor="middle" fontSize="8" fontWeight="700" fill={DOMAIN_META[codes[i]].color}>
            {DOMAIN_META[codes[i]].label}
          </text>
          <text x={pt[0]} y={pt[1] + 8} textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#9ca3af">
            {values[codes[i]]}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ── FitRing ──────────────────────────────────────────────────────────

function OvFitRing({ fit, color, size = 56 }: { fit: number; color: string; size?: number }) {
  const strokeW = 5;
  const r = (size - strokeW) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (fit / 100) * circumference;

  return (
    <svg width={size} height={size} className="ov-fit-ring">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`${color}15`} strokeWidth={strokeW} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeW}
        strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central"
        fontSize="13" fontWeight="750" fill={color}>{fit}%</text>
    </svg>
  );
}

// ── Achievement Icon ─────────────────────────────────────────────────

function AchievementIcon({ icon, color }: { icon: Achievement['icon']; color: string }) {
  const s = 22;
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (icon) {
    case 'prototype': return <svg {...props}><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M12 18v3" /><path d="M8 21h8" /></svg>;
    case 'signal': return <svg {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>;
    case 'peer': return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'lab': return <svg {...props}><path d="M9 3h6v7l4 9H5l4-9V3z" /><line x1="9" y1="3" x2="15" y2="3" /></svg>;
    case 'quiz': return <svg {...props}><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>;
    case 'systems': return <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>;
    case 'design': return <svg {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>;
    case 'presentation': return <svg {...props}><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>;
  }
}

// ═══════════════════════════════════════════════════════════════════════
//  Computed Data
// ═══════════════════════════════════════════════════════════════════════

const topDomain = [...MOCK_STUDENT_PROFILE.domainIndices].sort((a, b) => b.currentIndex - a.currentIndex)[0];
const pendingActions = COUNSELOR_ACTIONS.filter(a => a.status !== 'completed');
const recentTimeline = [...TIMELINE].reverse().slice(0, 5);
const recentBadges = [...ACHIEVEMENTS].sort((a, b) => new Date(b.earnedDate).getTime() - new Date(a.earnedDate).getTime()).slice(0, 4);
const topActions = [...pendingActions].sort((a, b) => {
  const o: Record<string, number> = { high: 0, medium: 1, low: 2 };
  return o[a.priority] - o[b.priority];
}).slice(0, 3);
const topMajor = MAJOR_FITS[0];
const topUni = UNIVERSITY_FITS[0];
const focusStudio = CURRENT_STUDIOS.reduce((a, b) => a.progress > b.progress ? a : b);

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function StudentDashboard() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const handleSignOut = async () => { await signOut(); navigate('/'); };

  const salutation = getSalutation();
  const displayName = getDisplayName(fullName, user?.email);
  const initials = getInitials(fullName, user?.email);

  return (
    <div className="sd-layout">
      {/* ── Top bar ── */}
      <header className="sd-topbar">
        <img src={lyceeLogo} alt="Lycée National" className="h-7" />
        <div className="sd-topbar__right">
          <div className="sd-avatar">{initials}</div>
          <button onClick={handleSignOut} className="sd-signout-btn" title="Sign out">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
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

        {/* ── Row 0: Welcome Banner ── */}
        <div className="ov-banner">
          <div className="ov-banner__dots" />
          <div className="ov-banner__glow" />
          <div className="ov-banner__content">
            <div className="ov-banner__text">
              <h1 className="ov-banner__salutation">
                {salutation.text}, {displayName}! <span>{salutation.emoji}</span>
              </h1>
              <p className="ov-banner__status">
                Grade {MOCK_STUDENT_PROFILE.gradeLevel} · {focusStudio.code} Week {focusStudio.weeks} · {ACHIEVEMENTS.length} Badges Earned
              </p>
            </div>
            <div className="ov-banner__signature">
              <OvMiniSignature />
            </div>
          </div>
        </div>

        {/* ── Row 1: Stat Cards ── */}
        <div className="ov-stats-row">
          <div className="ov-stat-card" onClick={() => navigate('/portfolio')} role="button" tabIndex={0}>
            <div className="ov-stat-icon" style={{ color: '#8b5cf6', background: 'rgba(139,92,246,0.1)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
            </div>
            <div className="ov-stat-info">
              <p className="ov-stat-value">{ACHIEVEMENTS.length}</p>
              <p className="ov-stat-label">Badges Earned</p>
            </div>
          </div>

          <div className="ov-stat-card" onClick={() => navigate('/my-studios')} role="button" tabIndex={0}>
            <div className="ov-stat-icon" style={{ color: '#6366f1', background: 'rgba(99,102,241,0.1)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
            </div>
            <div className="ov-stat-info">
              <p className="ov-stat-value">{CURRENT_STUDIOS.length}</p>
              <p className="ov-stat-label">Active Studios</p>
            </div>
          </div>

          <div className="ov-stat-card" onClick={() => navigate('/growth')} role="button" tabIndex={0}>
            <div className="ov-stat-icon" style={{ color: DOMAIN_META[topDomain.domainCode].color, background: `${DOMAIN_META[topDomain.domainCode].color}18` }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
            </div>
            <div className="ov-stat-info">
              <p className="ov-stat-value">{DOMAIN_META[topDomain.domainCode].label} <span className="ov-stat-score">{topDomain.currentIndex}</span></p>
              <p className="ov-stat-label">Top Domain</p>
            </div>
          </div>

          <div className="ov-stat-card" onClick={() => navigate('/insights')} role="button" tabIndex={0}>
            <div className="ov-stat-icon" style={{ color: '#ef4444', background: 'rgba(239,68,68,0.1)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            </div>
            <div className="ov-stat-info">
              <p className="ov-stat-value">{pendingActions.length}</p>
              <p className="ov-stat-label">Pending Actions</p>
            </div>
          </div>
        </div>

        {/* ── Row 2: Growth Radar + Active Studios ── */}
        <div className="ov-mid-row">
          <div className="ov-card ov-radar-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                Growth Radar
              </p>
              <button className="ov-view-all" onClick={() => navigate('/growth')}>View all <span>→</span></button>
            </div>
            <div className="ov-radar-wrap">
              <OvRadarChart />
            </div>
          </div>

          <div className="ov-card ov-studios-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                Active Studios
              </p>
              <button className="ov-view-all" onClick={() => navigate('/my-studios')}>View all <span>→</span></button>
            </div>
            <div className="ov-studios-list">
              {CURRENT_STUDIOS.map(s => (
                <div key={s.code} className="ov-studio-row" onClick={() => s.code === 'ENG 603' ? navigate('/studio/eng-603') : undefined} style={{ cursor: s.code === 'ENG 603' ? 'pointer' : 'default' }}>
                  <div className="ov-studio-info">
                    <span className="ov-studio-code">{s.code}</span>
                    <span className="ov-studio-title">{s.title}</span>
                  </div>
                  <div className="ov-studio-progress">
                    <div className="ov-studio-track">
                      <div className="ov-studio-fill" style={{ width: `${s.progress}%` }} />
                    </div>
                    <span className="ov-studio-pct">{s.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Row 3: Recent Activity + Top Insights ── */}
        <div className="ov-detail-row">
          <div className="ov-card ov-timeline-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                Recent Activity
              </p>
              <button className="ov-view-all" onClick={() => navigate('/portfolio')}>View all <span>→</span></button>
            </div>
            <div className="ov-timeline-list">
              {recentTimeline.map((e, i) => (
                <div key={e.id} className="ov-tl-item">
                  <div className="ov-tl-rail">
                    <div className="ov-tl-dot" style={{ background: TIMELINE_COLORS[e.type] }} />
                    {i < recentTimeline.length - 1 && <div className="ov-tl-connector" />}
                  </div>
                  <div className="ov-tl-content">
                    <p className="ov-tl-title">{e.title}</p>
                    <span className="ov-tl-date">{formatDate(e.date)} · {e.studio}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ov-card ov-insights-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>
                Top Insights
              </p>
              <button className="ov-view-all" onClick={() => navigate('/insights')}>View all <span>→</span></button>
            </div>

            <div className="ov-insight-row">
              <OvFitRing fit={topMajor.fit} color={topMajor.color} />
              <div className="ov-insight-info">
                <p className="ov-insight-label">Top Major Fit</p>
                <p className="ov-insight-value">{topMajor.name}</p>
                <span className="ov-insight-tier" style={{ color: topMajor.color, background: `${topMajor.color}12` }}>Strong Fit</span>
              </div>
            </div>

            <div className="ov-insight-divider" />

            <div className="ov-insight-row">
              <div className="ov-uni-badge" style={{ background: topUni.color }}>{topUni.name.charAt(0)}</div>
              <div className="ov-insight-info">
                <p className="ov-insight-label">Top University Match</p>
                <p className="ov-insight-value">{topUni.name}</p>
                <span className="ov-insight-meta">{topUni.location} · {topUni.fit}% fit</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Row 4: Priority Actions + Recent Badges ── */}
        <div className="ov-action-row">
          <div className="ov-card ov-actions-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                Priority Actions
              </p>
              <button className="ov-view-all" onClick={() => navigate('/insights')}>View all <span>→</span></button>
            </div>
            <div className="ov-actions-list">
              {topActions.map(a => (
                <div key={a.id} className="ov-action-item">
                  <div className="ov-action-bar" style={{ background: PRIORITY_COLORS[a.priority] }} />
                  <div className="ov-action-body">
                    <p className="ov-action-title">{a.title}</p>
                    <div className="ov-action-meta">
                      <span className="ov-action-badge" style={{ color: PRIORITY_COLORS[a.priority], background: `${PRIORITY_COLORS[a.priority]}14` }}>{a.priority}</span>
                      <span className="ov-action-domain">{a.domain}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ov-card ov-badges-card">
            <div className="ov-card-header">
              <p className="ov-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
                Recent Achievements
              </p>
              <button className="ov-view-all" onClick={() => navigate('/portfolio')}>View all <span>→</span></button>
            </div>
            <div className="ov-badges-grid">
              {recentBadges.map(a => (
                <div key={a.id} className="ov-badge-item">
                  <div className="ov-badge-icon" style={{ background: `${a.color}12`, color: a.color }}>
                    <AchievementIcon icon={a.icon} color={a.color} />
                  </div>
                  <p className="ov-badge-name">{a.title}</p>
                  <span className="ov-badge-date">{formatDate(a.earnedDate)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

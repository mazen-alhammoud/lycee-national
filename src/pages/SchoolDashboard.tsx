import { DOMAIN_META } from '../data/growthFramework';
import { SCHOOL_META, MOCK_STUDENTS } from '../data/schoolData';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import SchoolShell from '../components/SchoolShell';
import {
  studentInitials,
  domainAvg, totalBadges, totalStudios, avgIndex, topStudents,
  ScDomainBars, ScGrowthChart,
} from '../components/schoolComponents';

// ═══════════════════════════════════════════════════════════════════════
//  Overview Page — Banner, Stats, Domain Avg, Top Performers, Growth
// ═══════════════════════════════════════════════════════════════════════

export default function SchoolDashboard() {
  return (
    <SchoolShell>
      {/* ── Banner ── */}
      <div className="sc-banner">
        <div className="sc-banner__dots" />
        <div className="sc-banner__glow" />
        <div className="sc-banner__content">
          <img src={lyceeLogo} alt="Lycée National" className="sc-banner__logo" />
          <div className="sc-banner__text">
            <h1 className="sc-banner__title">{SCHOOL_META.name}</h1>
            <p className="sc-banner__sub">{SCHOOL_META.location} · {MOCK_STUDENTS.length} Students · {SCHOOL_META.counselors} Counselors</p>
          </div>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="sc-stats-row">
        <div className="sc-stat-card">
          <div className="sc-stat-icon" style={{ color: '#6366f1', background: 'rgba(99,102,241,0.1)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          </div>
          <div className="sc-stat-info">
            <p className="sc-stat-value">{MOCK_STUDENTS.length}</p>
            <p className="sc-stat-label">Total Students</p>
          </div>
        </div>
        <div className="sc-stat-card">
          <div className="sc-stat-icon" style={{ color: '#059669', background: 'rgba(5,150,105,0.1)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
          </div>
          <div className="sc-stat-info">
            <p className="sc-stat-value">{avgIndex}</p>
            <p className="sc-stat-label">Avg Growth Index</p>
          </div>
        </div>
        <div className="sc-stat-card">
          <div className="sc-stat-icon" style={{ color: '#8b5cf6', background: 'rgba(139,92,246,0.1)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
          </div>
          <div className="sc-stat-info">
            <p className="sc-stat-value">{totalStudios}</p>
            <p className="sc-stat-label">Active Studios</p>
          </div>
        </div>
        <div className="sc-stat-card">
          <div className="sc-stat-icon" style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.1)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
          </div>
          <div className="sc-stat-info">
            <p className="sc-stat-value">{totalBadges}</p>
            <p className="sc-stat-label">Badges Earned</p>
          </div>
        </div>
      </div>

      {/* ── Domain Avg + Top Performers ── */}
      <div className="sc-mid-row">
        <div className="sc-card sc-domain-card">
          <p className="sc-card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
            Domain Averages
          </p>
          <ScDomainBars avgs={domainAvg} />
        </div>

        <div className="sc-card sc-top-card">
          <p className="sc-card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            Top Performers
          </p>
          <div className="sc-top-list">
            {topStudents.map((st, i) => {
              const topColor = DOMAIN_META[st.topDomain].color;
              return (
                <div key={st.id} className="sc-top-row">
                  <span className="sc-top-rank" style={{ color: i === 0 ? '#f59e0b' : i === 1 ? '#9ca3af' : '#cd7f32' }}>#{i + 1}</span>
                  <div className="sc-top-avatar" style={{ background: `${topColor}18`, color: topColor }}>{studentInitials(st.name)}</div>
                  <div className="sc-top-info">
                    <p className="sc-top-name">{st.name}</p>
                    <span className="sc-top-meta">G{st.gradeLevel} · {DOMAIN_META[st.topDomain].label}</span>
                  </div>
                  <span className="sc-top-score">{st.overallIndex}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── School-wide Growth ── */}
      <div className="sc-card sc-growth-section">
        <p className="sc-card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
          School-wide Growth Trajectory
        </p>
        <ScGrowthChart />
      </div>
    </SchoolShell>
  );
}

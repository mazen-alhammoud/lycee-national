import { MOCK_STUDENTS } from '../data/schoolData';
import SchoolShell from '../components/SchoolShell';
import {
  ScFitRing,
  matchDist, majorFitDist, avgReadiness,
} from '../components/schoolComponents';

// ═══════════════════════════════════════════════════════════════════════
//  University Match Overview
// ═══════════════════════════════════════════════════════════════════════

function ScUniversityMatchOverview() {
  const total = matchDist.reach + matchDist.match + matchDist.safety;
  const items = [
    { label: 'Reach', count: matchDist.reach, color: '#ef4444', bg: 'rgba(239,68,68,0.06)' },
    { label: 'Match', count: matchDist.match, color: '#6366f1', bg: 'rgba(99,102,241,0.06)' },
    { label: 'Safety', count: matchDist.safety, color: '#059669', bg: 'rgba(5,150,105,0.06)' },
  ];

  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
        University Match
      </p>
      <div className="sc-match-stats">
        {items.map(it => (
          <div key={it.label} className="sc-match-stat" style={{ background: it.bg }}>
            <div className="sc-match-stat-count" style={{ color: it.color }}>{it.count}</div>
            <div className="sc-match-stat-label" style={{ color: it.color }}>{it.label}</div>
          </div>
        ))}
      </div>
      <div className="sc-match-bar">
        {items.map(it => (
          <div
            key={it.label}
            className="sc-match-segment"
            style={{ width: total > 0 ? `${(it.count / total) * 100}%` : '0%', background: it.color }}
          />
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Readiness Scores
// ═══════════════════════════════════════════════════════════════════════

function ScReadinessScores() {
  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
        Application Readiness
      </p>
      <div className="sc-readiness-header">
        <div className="sc-readiness-avg">
          <ScFitRing value={avgReadiness} size={72} />
          <p className="sc-readiness-avg-label">School Avg</p>
        </div>
        <div style={{ flex: 1 }}>
          <div className="sc-readiness-grid">
            {[...MOCK_STUDENTS].sort((a, b) => b.universityReadiness - a.universityReadiness).map(st => {
              const color = st.universityReadiness >= 75 ? '#059669' : st.universityReadiness >= 55 ? '#f59e0b' : '#ef4444';
              return (
                <div key={st.id} className="sc-readiness-student">
                  <ScFitRing value={st.universityReadiness} size={40} color={color} />
                  <span className="sc-readiness-name">{st.name.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Major Fit Distribution
// ═══════════════════════════════════════════════════════════════════════

function ScMajorFitDistribution() {
  const maxCount = majorFitDist.length > 0 ? majorFitDist[0].count : 1;
  return (
    <div className="sc-card" style={{ marginTop: '0.875rem' }}>
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
        Top Major Fits Across Students
      </p>
      <div className="sc-major-bars">
        {majorFitDist.map(m => (
          <div key={m.name} className="sc-major-bar-row">
            <span className="sc-major-bar-label">{m.name}</span>
            <div className="sc-major-bar-track">
              <div className="sc-major-bar-fill" style={{ width: `${(m.count / maxCount) * 100}%` }} />
            </div>
            <span className="sc-major-bar-value">{m.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Page
// ═══════════════════════════════════════════════════════════════════════

export default function SchoolReadiness() {
  return (
    <SchoolShell>
      <div className="sc-section-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
        <div>
          <p className="sc-section-title" style={{ margin: 0 }}>University Readiness</p>
          <p className="sc-section-subtitle">Major fit distribution, match categories, and application readiness</p>
        </div>
      </div>

      <div className="sc-two-col">
        <ScUniversityMatchOverview />
        <ScReadinessScores />
      </div>
      <ScMajorFitDistribution />
    </SchoolShell>
  );
}

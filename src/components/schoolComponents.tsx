/* ══════════════════════════════════════════
   Shared school dashboard components,
   helpers, and computed data
   ══════════════════════════════════════════ */

import { DOMAIN_META, DOMAIN_CODES, type DomainCode } from '../data/growthFramework';
import {
  MOCK_STUDENTS,
  computeSchoolDomainAvg, computeSchoolGrowthTimeline,
  computeAtRiskStudents, computeCohortComparison, computeGradeDistribution,
  computeAvgStudioCompletion, computeMajorFitDistribution,
  computeUniversityMatchDistribution, computeAvgReadiness,
  type SchoolStudent,
} from '../data/schoolData';

// ═══════════════════════════════════════════════════════════════════════
//  Helpers
// ═══════════════════════════════════════════════════════════════════════

export function studentInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] ?? '') + (parts[parts.length - 1]?.[0] ?? '');
}

export const TREND_ICON: Record<string, { symbol: string; color: string }> = {
  rising: { symbol: '↑', color: '#059669' },
  stable: { symbol: '→', color: '#6b7280' },
  declining: { symbol: '↓', color: '#ef4444' },
};

export const EVENT_COLORS: Record<string, string> = {
  badge: '#f59e0b',
  milestone: '#6366f1',
  submission: '#059669',
  'studio-start': '#8b5cf6',
};

export function daysAgo(isoDate: string): string {
  const diff = Math.floor((Date.now() - new Date(isoDate).getTime()) / 86_400_000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${diff}d ago`;
}

// ═══════════════════════════════════════════════════════════════════════
//  Computed Data
// ═══════════════════════════════════════════════════════════════════════

export const domainAvg = computeSchoolDomainAvg(MOCK_STUDENTS);
export const growthTimeline = computeSchoolGrowthTimeline(MOCK_STUDENTS);
export const totalBadges = MOCK_STUDENTS.reduce((s, st) => s + st.badges, 0);
export const totalStudios = MOCK_STUDENTS.reduce((s, st) => s + st.activeStudios, 0);
export const avgIndex = Math.round(MOCK_STUDENTS.reduce((s, st) => s + st.overallIndex, 0) / MOCK_STUDENTS.length);
export const topStudents = [...MOCK_STUDENTS].sort((a, b) => b.overallIndex - a.overallIndex).slice(0, 3);

// Performance analytics
export const atRiskStudents = computeAtRiskStudents(MOCK_STUDENTS);
export const cohortData = computeCohortComparison(MOCK_STUDENTS);
export const gradeDist = computeGradeDistribution(MOCK_STUDENTS);

// Engagement
export const avgCompletion = computeAvgStudioCompletion(MOCK_STUDENTS);
export const badgeLeaderboard = [...MOCK_STUDENTS].sort((a, b) => b.badges - a.badges).slice(0, 5);

// University readiness
export const majorFitDist = computeMajorFitDistribution(MOCK_STUDENTS);
export const matchDist = computeUniversityMatchDistribution(MOCK_STUDENTS);
export const avgReadiness = computeAvgReadiness(MOCK_STUDENTS);

// ═══════════════════════════════════════════════════════════════════════
//  Reusable SVG Components
// ═══════════════════════════════════════════════════════════════════════

export function ScDomainBars({ avgs }: { avgs: Record<DomainCode, number> }) {
  return (
    <div className="sc-domain-bars">
      {DOMAIN_CODES.map(code => {
        const meta = DOMAIN_META[code];
        return (
          <div key={code} className="sc-domain-bar-row">
            <span className="sc-domain-bar-label" style={{ color: meta.color }}>{meta.label}</span>
            <div className="sc-domain-bar-track">
              <div className="sc-domain-bar-fill" style={{ width: `${avgs[code]}%`, background: meta.color }} />
            </div>
            <span className="sc-domain-bar-value">{avgs[code]}</span>
          </div>
        );
      })}
    </div>
  );
}

export function ScMiniDomainBars({ domains }: { domains: Record<DomainCode, number> }) {
  return (
    <div className="sc-mini-bars">
      {DOMAIN_CODES.map(code => (
        <div key={code} className="sc-mini-bar-track" title={`${DOMAIN_META[code].label}: ${domains[code]}`}>
          <div className="sc-mini-bar-fill" style={{ width: `${domains[code]}%`, background: DOMAIN_META[code].color }} />
        </div>
      ))}
    </div>
  );
}

// ── Growth Chart ─────────────────────────────────────────────────

const GC_W = 640;
const GC_H = 180;
const GC_PAD = { l: 36, r: 12, t: 12, b: 28 };
const GC_PW = GC_W - GC_PAD.l - GC_PAD.r;
const GC_PH = GC_H - GC_PAD.t - GC_PAD.b;

function gcX(i: number, n: number) { return GC_PAD.l + (i / Math.max(n - 1, 1)) * GC_PW; }
function gcY(v: number) { return GC_PAD.t + GC_PH - (v / 100) * GC_PH; }

export function ScGrowthChart() {
  const pts = growthTimeline;
  const n = pts.length;
  if (n < 2) return null;

  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${gcX(i, n)},${gcY(p.index)}`).join(' ');
  const area = `${line} L${gcX(n - 1, n)},${GC_PAD.t + GC_PH} L${gcX(0, n)},${GC_PAD.t + GC_PH} Z`;

  return (
    <div className="sc-growth-wrap">
      <svg viewBox={`0 0 ${GC_W} ${GC_H}`} preserveAspectRatio="xMidYMid meet" width="100%">
        {[0, 25, 50, 75, 100].map(v => (
          <g key={v}>
            <line x1={GC_PAD.l} x2={GC_W - GC_PAD.r} y1={gcY(v)} y2={gcY(v)} stroke="rgba(99,102,241,0.07)" strokeWidth="1" />
            <text x={GC_PAD.l - 6} y={gcY(v) + 3} textAnchor="end" fontSize="8" fill="#9ca3af" fontWeight="600">{v}</text>
          </g>
        ))}
        {pts.map((p, i) => (
          <text key={p.year} x={gcX(i, n)} y={GC_H - 6} textAnchor="middle" fontSize="7" fill="#9ca3af" fontWeight="600">{p.year}</text>
        ))}
        <path d={area} fill="rgba(99,102,241,0.08)" />
        <path d={line} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => (
          <circle key={i} cx={gcX(i, n)} cy={gcY(p.index)} r="3.5" fill="#fff" stroke="#6366f1" strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
}

// ── Fit Ring ─────────────────────────────────────────────────────

export function ScFitRing({ value, size = 48, color = '#6366f1' }: { value: number; size?: number; color?: string }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`${color}15`} strokeWidth="5" />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth="5"
        strokeDasharray={c} strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x={size / 2} y={size / 2 + 4} textAnchor="middle" fontSize={size * 0.22} fontWeight="750" fill={color}>{value}</text>
    </svg>
  );
}

// ── Student Card ─────────────────────────────────────────────────

export function ScStudentCard({ student }: { student: SchoolStudent }) {
  const trend = TREND_ICON[student.trend];
  const topColor = DOMAIN_META[student.topDomain].color;
  return (
    <div className="sc-student-card">
      <div className="sc-student-top">
        <div className="sc-student-avatar" style={{ background: `${topColor}18`, color: topColor }}>
          {studentInitials(student.name)}
        </div>
        <div className="sc-student-info">
          <p className="sc-student-name">{student.name}</p>
          <div className="sc-student-badges-row">
            <span className="sc-grade-badge">G{student.gradeLevel}</span>
            <span className="sc-trend-badge" style={{ color: trend.color, background: `${trend.color}12` }}>
              {trend.symbol} {student.trend}
            </span>
          </div>
        </div>
        <div className="sc-student-score" style={{ color: topColor }}>
          <span className="sc-student-score-num">{student.overallIndex}</span>
          <span className="sc-student-score-label">avg</span>
        </div>
      </div>
      <ScMiniDomainBars domains={student.domains} />
      <div className="sc-student-bottom">
        <span className="sc-student-top-domain" style={{ color: topColor, background: `${topColor}10` }}>
          {DOMAIN_META[student.topDomain].label}
        </span>
        <div className="sc-student-counts">
          <span title="Badges">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
            {student.badges}
          </span>
          <span title="Active Studios">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
            {student.activeStudios}
          </span>
        </div>
      </div>
    </div>
  );
}

import { DOMAIN_META, DOMAIN_CODES } from '../data/growthFramework';
import { MOCK_STUDENTS } from '../data/schoolData';
import SchoolShell from '../components/SchoolShell';
import {
  studentInitials, TREND_ICON,
  atRiskStudents, cohortData, gradeDist,
} from '../components/schoolComponents';

// ═══════════════════════════════════════════════════════════════════════
//  At-Risk Alert
// ═══════════════════════════════════════════════════════════════════════

function ScAtRiskAlert() {
  if (atRiskStudents.length === 0) return null;
  return (
    <div className="sc-alert-card">
      <div className="sc-alert-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
        <div>
          <p className="sc-alert-label">At-Risk Students</p>
          <p className="sc-alert-sub">Declining trend or index below 55</p>
        </div>
        <span className="sc-alert-count">{atRiskStudents.length}</span>
      </div>
      <div className="sc-alert-list">
        {atRiskStudents.map(st => {
          const trend = TREND_ICON[st.trend];
          return (
            <div key={st.id} className="sc-alert-item">
              <div className="sc-top-avatar" style={{ background: 'rgba(239,68,68,0.08)', color: '#ef4444', width: 28, height: 28, borderRadius: 8, fontSize: '0.6rem' }}>
                {studentInitials(st.name)}
              </div>
              <span className="sc-alert-name">{st.name}</span>
              <span style={{ color: trend.color, fontSize: '0.75rem', fontWeight: 700 }}>{trend.symbol}</span>
              <span className="sc-alert-index">{st.overallIndex}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Grade Distribution (Donut)
// ═══════════════════════════════════════════════════════════════════════

function ScGradeDistribution() {
  const total = MOCK_STUDENTS.length;
  const tiers = [
    { label: 'High (75+)', count: gradeDist.high, color: '#059669' },
    { label: 'Moderate (55–74)', count: gradeDist.moderate, color: '#f59e0b' },
    { label: 'Developing (<55)', count: gradeDist.developing, color: '#ef4444' },
  ];

  const R = 52;
  const STROKE = 14;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const arcs = tiers.map(t => {
    const pct = total > 0 ? t.count / total : 0;
    const dashLen = pct * C;
    const arc = { ...t, dashLen, dashOffset: -offset, pct };
    offset += dashLen;
    return arc;
  });

  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>
        Performance Tiers
      </p>
      <div className="sc-distrib-layout">
        <div className="sc-donut-wrap">
          <svg width="140" height="140" viewBox="0 0 140 140">
            {arcs.map(a => (
              <circle
                key={a.label}
                cx="70" cy="70" r={R}
                fill="none"
                stroke={a.color}
                strokeWidth={STROKE}
                strokeDasharray={`${a.dashLen} ${C - a.dashLen}`}
                strokeDashoffset={a.dashOffset}
                transform="rotate(-90 70 70)"
                strokeLinecap="round"
              />
            ))}
            <text x="70" y="66" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1e1b4b">{total}</text>
            <text x="70" y="82" textAnchor="middle" fontSize="9" fontWeight="600" fill="#9ca3af">Students</text>
          </svg>
        </div>
        <div className="sc-distrib-legend">
          {tiers.map(t => (
            <div key={t.label} className="sc-distrib-legend-item">
              <span className="sc-distrib-dot" style={{ background: t.color }} />
              <span className="sc-distrib-label">{t.label}</span>
              <span className="sc-distrib-count">{t.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Cohort Comparison Chart
// ═══════════════════════════════════════════════════════════════════════

function ScCohortChart() {
  const W = 640, H = 200;
  const PAD = { l: 46, r: 12, t: 16, b: 32 };
  const PW = W - PAD.l - PAD.r;
  const PH = H - PAD.t - PAD.b;
  const groupW = PW / 6;
  const barW = 18;
  const gap = 4;

  const g11Color = 'rgba(99,102,241,0.35)';
  const g12Color = '#6366f1';

  return (
    <div className="sc-card" style={{ marginTop: '0.875rem' }}>
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
        Cohort Comparison — G11 vs G12
      </p>
      <div className="sc-cohort-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" width="100%">
          {[0, 25, 50, 75, 100].map(v => {
            const y = PAD.t + PH - (v / 100) * PH;
            return (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="rgba(99,102,241,0.07)" strokeWidth="1" />
                <text x={PAD.l - 8} y={y + 3} textAnchor="end" fontSize="8" fill="#9ca3af" fontWeight="600">{v}</text>
              </g>
            );
          })}
          {DOMAIN_CODES.map((code, i) => {
            const cx = PAD.l + groupW * i + groupW / 2;
            const v11 = cohortData.g11[code];
            const v12 = cohortData.g12[code];
            const y0 = PAD.t + PH;
            const h11 = (v11 / 100) * PH;
            const h12 = (v12 / 100) * PH;
            return (
              <g key={code}>
                <rect x={cx - barW - gap / 2} y={y0 - h11} width={barW} height={h11} rx={4} fill={g11Color} />
                <rect x={cx + gap / 2} y={y0 - h12} width={barW} height={h12} rx={4} fill={g12Color} />
                <text x={cx - barW / 2 - gap / 2} y={y0 - h11 - 4} textAnchor="middle" fontSize="7" fontWeight="700" fill="#6366f1">{v11}</text>
                <text x={cx + barW / 2 + gap / 2} y={y0 - h12 - 4} textAnchor="middle" fontSize="7" fontWeight="700" fill="#1e1b4b">{v12}</text>
                <text x={cx} y={H - 8} textAnchor="middle" fontSize="8" fontWeight="700" fill={DOMAIN_META[code].color}>{DOMAIN_META[code].label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="sc-cohort-legend">
        <span className="sc-cohort-legend-item"><span className="sc-cohort-legend-dot" style={{ background: g11Color }} /> Grade 11</span>
        <span className="sc-cohort-legend-item"><span className="sc-cohort-legend-dot" style={{ background: g12Color }} /> Grade 12</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Domain Heatmap
// ═══════════════════════════════════════════════════════════════════════

function ScDomainHeatmap() {
  const students = MOCK_STUDENTS;
  const cellW = 64;
  const cellH = 26;
  const labelW = 120;
  const headerH = 28;
  const W = labelW + cellW * 6 + 4;
  const H = headerH + cellH * students.length + 4;

  return (
    <div className="sc-card" style={{ marginTop: '0.875rem' }}>
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><rect x="7" y="7" width="3" height="3" /><rect x="14" y="7" width="3" height="3" /><rect x="7" y="14" width="3" height="3" /><rect x="14" y="14" width="3" height="3" /></svg>
        Domain Heatmap
      </p>
      <div className="sc-heatmap-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="xMinYMin meet" style={{ minWidth: W }}>
          {DOMAIN_CODES.map((code, ci) => (
            <text key={code} x={labelW + ci * cellW + cellW / 2} y={16} textAnchor="middle" fontSize="8" fontWeight="700" fill={DOMAIN_META[code].color}>
              {DOMAIN_META[code].label}
            </text>
          ))}
          {students.map((st, ri) => {
            const y = headerH + ri * cellH;
            return (
              <g key={st.id}>
                <text x={labelW - 8} y={y + cellH / 2 + 3} textAnchor="end" fontSize="8" fontWeight="600" fill="#1e1b4b">
                  {st.name.length > 16 ? st.name.slice(0, 15) + '…' : st.name}
                </text>
                {DOMAIN_CODES.map((code, ci) => {
                  const val = st.domains[code];
                  const color = DOMAIN_META[code].color;
                  const opacity = 0.15 + (val / 100) * 0.75;
                  return (
                    <g key={code}>
                      <rect
                        x={labelW + ci * cellW + 2}
                        y={y + 2}
                        width={cellW - 4}
                        height={cellH - 4}
                        rx={5}
                        fill={color}
                        opacity={opacity}
                      />
                      <text
                        x={labelW + ci * cellW + cellW / 2}
                        y={y + cellH / 2 + 3}
                        textAnchor="middle"
                        fontSize="8"
                        fontWeight="700"
                        fill={val > 65 ? '#fff' : '#1e1b4b'}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Page
// ═══════════════════════════════════════════════════════════════════════

export default function SchoolAnalytics() {
  return (
    <SchoolShell>
      <div className="sc-section-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
        <div>
          <p className="sc-section-title" style={{ margin: 0 }}>Student Performance Analytics</p>
          <p className="sc-section-subtitle">Identify trends, compare cohorts, and track at-risk students</p>
        </div>
      </div>

      <div className="sc-two-col">
        <ScAtRiskAlert />
        <ScGradeDistribution />
      </div>

      <ScCohortChart />
      <ScDomainHeatmap />
    </SchoolShell>
  );
}

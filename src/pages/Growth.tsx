import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import {
  DOMAIN_META, DOMAIN_CODES, getSkillsForDomain, getSkillById,
  type DomainCode, type DomainIndex, type PerformanceLevel, type Trend,
  type YearlySnapshot,
} from '../data/growthFramework';
import { MOCK_STUDENT_PROFILE } from '../data/mockGrowthData';
import './StudentDashboard.css';
import './Growth.css';

// ═══════════════════════════════════════════════════════════════════════
//  Helpers
// ═══════════════════════════════════════════════════════════════════════

function getInitials(fullName: string | null, email: string | undefined): string {
  if (fullName) {
    const parts = fullName.trim().split(/\s+/);
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  return email?.[0]?.toUpperCase() ?? '?';
}

function domainTrend(d: DomainIndex): Trend {
  const diff = d.currentIndex - d.previousIndex;
  if (diff > 3) return 'rising';
  if (diff < -3) return 'declining';
  return 'stable';
}

// ═══════════════════════════════════════════════════════════════════════
//  SVG Chart Components
// ═══════════════════════════════════════════════════════════════════════

// ── Multi-series line chart (overview) ──────────────────────────────

const OV_W = 600;
const OV_H = 220;
const OV_PAD = { l: 36, r: 12, t: 14, b: 28 };
const OV_PW = OV_W - OV_PAD.l - OV_PAD.r;
const OV_PH = OV_H - OV_PAD.t - OV_PAD.b;

function ovX(i: number, total: number) {
  return OV_PAD.l + (i / Math.max(total - 1, 1)) * OV_PW;
}
function ovY(v: number) {
  return OV_PAD.t + OV_PH - (v / 100) * OV_PH;
}

/** Build all unique time labels from all domains, preserving order */
function buildTimeline(domains: DomainIndex[]): string[] {
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const d of domains) {
    for (const s of d.yearlyProgression) {
      if (!seen.has(s.year)) { seen.add(s.year); labels.push(s.year); }
    }
  }
  return labels;
}

function OverviewChart({ domains }: { domains: DomainIndex[] }) {
  const timeline = buildTimeline(domains);
  const n = timeline.length;

  // Build path data for each domain
  const series = domains.map(d => {
    const meta = DOMAIN_META[d.domainCode];
    // Map domain snapshots onto unified timeline indices
    const map = new Map(d.yearlyProgression.map(s => [s.year, s.index]));
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < n; i++) {
      const val = map.get(timeline[i]);
      if (val !== undefined) points.push({ x: ovX(i, n), y: ovY(val) });
    }
    return { code: d.domainCode, color: meta.color, points };
  });

  return (
    <div className="gr-overview-card">
      <div className="gr-overview-card__header">
        <p className="gr-overview-card__title">Domain Growth Trajectories</p>
      </div>
      <div className="gr-chart-wrap">
        <svg viewBox={`0 0 ${OV_W} ${OV_H}`} preserveAspectRatio="xMidYMid meet">
          {/* Y grid lines */}
          {[0, 25, 50, 75, 100].map(v => (
            <g key={v}>
              <line x1={OV_PAD.l} x2={OV_W - OV_PAD.r} y1={ovY(v)} y2={ovY(v)} stroke="rgba(99,102,241,0.07)" strokeWidth="1" />
              <text x={OV_PAD.l - 6} y={ovY(v) + 3} textAnchor="end" fontSize="8" fill="#9ca3af" fontWeight="600">{v}</text>
            </g>
          ))}
          {/* X labels */}
          {timeline.map((label, i) => (
            <text key={label} x={ovX(i, n)} y={OV_H - 6} textAnchor="middle" fontSize="7" fill="#9ca3af" fontWeight="600">{label}</text>
          ))}
          {/* Area fills + lines */}
          {series.map(s => {
            if (s.points.length < 2) return null;
            const linePath = s.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
            const areaPath = linePath + ` L${s.points[s.points.length - 1].x},${ovY(0)} L${s.points[0].x},${ovY(0)} Z`;
            return (
              <g key={s.code}>
                <path d={areaPath} fill={s.color} opacity="0.06" />
                <path d={linePath} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                {s.points.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r="3" fill="#fff" stroke={s.color} strokeWidth="2" />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      {/* Legend */}
      <div className="gr-legend">
        {DOMAIN_CODES.map(code => (
          <span key={code} className="gr-legend__item">
            <span className="gr-legend__dot" style={{ background: DOMAIN_META[code].color }} />
            {DOMAIN_META[code].label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Sparkline (mini line chart for domain cards) ────────────────────

const SP_W = 200;
const SP_H = 48;
const SP_PAD = 4;

function Sparkline({ data, color }: { data: YearlySnapshot[]; color: string }) {
  if (data.length < 2) return null;
  const vals = data.map(d => d.index);
  const n = vals.length;
  const max = 100;
  const px = (i: number) => SP_PAD + (i / (n - 1)) * (SP_W - SP_PAD * 2);
  const py = (v: number) => SP_PAD + (SP_H - SP_PAD * 2) - (v / max) * (SP_H - SP_PAD * 2);

  const linePath = vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${px(i)},${py(v)}`).join(' ');
  const areaPath = linePath + ` L${px(n - 1)},${SP_H - SP_PAD} L${px(0)},${SP_H - SP_PAD} Z`;

  return (
    <div className="gr-sparkline-wrap">
      <svg viewBox={`0 0 ${SP_W} ${SP_H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`spGrad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#spGrad-${color.replace('#', '')})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* End dot */}
        <circle cx={px(n - 1)} cy={py(vals[n - 1])} r="3" fill="#fff" stroke={color} strokeWidth="2" />
      </svg>
    </div>
  );
}

// ── Radar Chart (synthesis) ─────────────────────────────────────────

const RAD_S = 240;
const RAD_CX = RAD_S / 2;
const RAD_CY = RAD_S / 2;
const RAD_R = 90;

function radarPt(i: number, value: number, total: number): [number, number] {
  const angle = (2 * Math.PI * i) / total - Math.PI / 2;
  const dist = (value / 100) * RAD_R;
  return [RAD_CX + dist * Math.cos(angle), RAD_CY + dist * Math.sin(angle)];
}

function RadarChart({ values }: { values: Record<DomainCode, number> }) {
  const codes = DOMAIN_CODES;
  const n = codes.length;

  // Grid rings
  const rings = [25, 50, 75, 100];
  const gridRings = rings.map(r => {
    const pts = Array.from({ length: n }, (_, i) => radarPt(i, r, n));
    return pts.map(p => `${p[0]},${p[1]}`).join(' ');
  });

  // Axes
  const axes = codes.map((_, i) => radarPt(i, 100, n));

  // Data polygon
  const dataPoints = codes.map((c, i) => radarPt(i, values[c], n));
  const dataPoly = dataPoints.map(p => `${p[0]},${p[1]}`).join(' ');

  // Labels
  const labelPts = codes.map((_, i) => radarPt(i, 115, n));

  return (
    <div className="gr-radar-wrap">
      <svg width={RAD_S} height={RAD_S} viewBox={`0 0 ${RAD_S} ${RAD_S}`}>
        {/* Grid */}
        {gridRings.map((pts, i) => (
          <polygon key={i} points={pts} fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
        ))}
        {/* Axes */}
        {axes.map((pt, i) => (
          <line key={i} x1={RAD_CX} y1={RAD_CY} x2={pt[0]} y2={pt[1]} stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
        ))}
        {/* Data fill */}
        <polygon points={dataPoly} fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="2" strokeLinejoin="round" />
        {/* Data dots */}
        {dataPoints.map((pt, i) => (
          <circle key={i} cx={pt[0]} cy={pt[1]} r="4" fill="#fff" stroke={DOMAIN_META[codes[i]].color} strokeWidth="2.5" />
        ))}
        {/* Labels */}
        {labelPts.map((pt, i) => (
          <text key={i} x={pt[0]} y={pt[1] + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill={DOMAIN_META[codes[i]].color}>
            {DOMAIN_META[codes[i]].label}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ── Velocity Bar Chart (SVG) ────────────────────────────────────────

const VEL_W = 280;
const VEL_H = 150;
const VEL_PAD = { l: 52, r: 12, t: 8, b: 8 };
const VEL_BAR_H = 16;
const VEL_GAP = 6;

function VelocityChart() {
  const data = MOCK_STUDENT_PROFILE.crossDomainPatterns.growthVelocity;
  const maxV = Math.max(...data.map(d => Math.abs(d.velocity)), 1);
  const barAreaW = VEL_W - VEL_PAD.l - VEL_PAD.r;

  return (
    <div className="gr-velocity-chart-wrap">
      <svg viewBox={`0 0 ${VEL_W} ${VEL_H}`} preserveAspectRatio="xMidYMid meet">
        {data.map((v, i) => {
          const meta = DOMAIN_META[v.domainCode];
          const y = VEL_PAD.t + i * (VEL_BAR_H + VEL_GAP);
          const barW = (Math.abs(v.velocity) / maxV) * (barAreaW - 30);
          return (
            <g key={v.domainCode}>
              {/* Label */}
              <text x={VEL_PAD.l - 6} y={y + VEL_BAR_H / 2 + 3} textAnchor="end" fontSize="8" fontWeight="700" fill={meta.color}>
                {meta.label}
              </text>
              {/* Track */}
              <rect x={VEL_PAD.l} y={y} width={barAreaW - 30} height={VEL_BAR_H} rx="4" fill="rgba(99,102,241,0.04)" />
              {/* Bar */}
              <rect x={VEL_PAD.l} y={y} width={barW} height={VEL_BAR_H} rx="4" fill={meta.color} opacity="0.7" />
              {/* Value */}
              <text x={VEL_PAD.l + barAreaW - 20} y={y + VEL_BAR_H / 2 + 3} textAnchor="end" fontSize="9" fontWeight="700" fill="#1e1b4b">
                {v.velocity > 0 ? '+' : ''}{v.velocity}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  UI Components
// ═══════════════════════════════════════════════════════════════════════

function TrendArrow({ trend }: { trend: Trend }) {
  if (trend === 'rising') return (
    <span className="gr-trend gr-trend--rising">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
    </span>
  );
  if (trend === 'declining') return (
    <span className="gr-trend gr-trend--declining">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  );
  return (
    <span className="gr-trend gr-trend--stable">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
    </span>
  );
}

function LevelBadge({ level }: { level: PerformanceLevel }) {
  return <span className={`gr-level gr-level--${level}`}>{level}</span>;
}

// ── Domain Card with sparkline ──────────────────────────────────────

function DomainCard({ d, expanded, onToggle }: { d: DomainIndex; expanded: boolean; onToggle: () => void }) {
  const meta = DOMAIN_META[d.domainCode];
  const skills = getSkillsForDomain(d.domainCode);
  const delta = d.currentIndex - d.previousIndex;

  return (
    <div
      className={`gr-domain-card${expanded ? ' gr-domain-card--expanded' : ''}${!d.evidenceSufficiency ? ' gr-domain-card--insufficient' : ''}`}
      style={{ '--domain-color': meta.color } as React.CSSProperties}
      onClick={onToggle}
    >
      <div className="gr-domain-card__accent" />

      <div className="gr-domain-top">
        <div className="gr-domain-info">
          <p className="gr-domain-label">{meta.label}</p>
          <p className="gr-domain-name">{meta.name}</p>
        </div>
        <div className="gr-domain-score-block">
          <p className="gr-domain-score">{d.currentIndex}</p>
          <span className={`gr-domain-delta ${delta > 0 ? 'gr-domain-delta--up' : 'gr-domain-delta--flat'}`}>
            {delta > 0 && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
            )}
            {delta > 0 ? `+${delta}` : delta === 0 ? '0' : delta}
          </span>
        </div>
      </div>

      {/* Sparkline chart */}
      <Sparkline data={d.yearlyProgression} color={meta.color} />

      {!d.evidenceSufficiency && (
        <span className="gr-insufficient-badge">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 9v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>
          Insufficient evidence
        </span>
      )}

      <p className="gr-expand-hint">{expanded ? 'Click to collapse' : 'Click for skill detail'}</p>

      {/* Expanded: Tier 1 skill evidence */}
      {expanded && (
        <div className="gr-skills-panel" onClick={e => e.stopPropagation()}>
          {d.skills.map(sk => {
            const def = skills.find(s => s.id === sk.skillId);
            return (
              <div key={sk.skillId} className="gr-skill-row">
                <span className="gr-skill-id">{sk.skillId}</span>
                <span className="gr-skill-name">{def?.name ?? sk.skillId}</span>
                <LevelBadge level={sk.currentLevel} />
                <div className="gr-score-bar">
                  <div className="gr-score-bar__track">
                    <div className="gr-score-bar__fill" style={{ width: `${sk.stabilizedScore}%` }} />
                  </div>
                  <div className="gr-score-bar__meta">
                    <span>{sk.stabilizedScore}</span>
                    <span>str {(sk.evidenceStrength * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <div className="gr-skill-trend">
                  <TrendArrow trend={sk.recentTrend} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Tier 3: Pattern Cards ───────────────────────────────────────────

function getAlignmentQual(interest: number, performance: number) {
  const gap = interest - performance;
  if (Math.abs(gap) <= 5) return { label: 'Aligned', desc: 'Motivation and competence are well matched', color: '#059669', icon: '=' };
  if (gap >= 16) return { label: 'High Drive, Building Skill', desc: 'Strong motivation outpacing current ability — growth opportunity', color: '#f59e0b', icon: '↑' };
  if (gap >= 6) return { label: 'Motivated Learner', desc: 'Interest leads performance — skill is catching up', color: '#6366f1', icon: '↗' };
  if (gap <= -16) return { label: 'Untapped Potential', desc: 'Performance exceeds expressed interest — latent strength', color: '#8b5cf6', icon: '◆' };
  return { label: 'Emerging Awareness', desc: 'Competence slightly ahead of self-reported interest', color: '#06b6d4', icon: '↘' };
}

function AlignmentCard() {
  const data = MOCK_STUDENT_PROFILE.crossDomainPatterns.interestPerformanceAlignment;
  return (
    <div className="gr-pattern-card">
      <p className="gr-pattern-card__title">Interest–Performance Alignment</p>
      <p className="gr-pattern-card__desc">Qualitative read on where motivation meets demonstrated competence</p>
      <div className="gr-alignment">
        {data.map(a => {
          const meta = DOMAIN_META[a.domainCode];
          const q = getAlignmentQual(a.interest, a.performance);
          return (
            <div key={a.domainCode} className="gr-alignment__row" style={{ '--domain-color': meta.color } as React.CSSProperties}>
              <span className="gr-alignment__label">{meta.label}</span>
              <div className="gr-alignment__qual">
                <span className="gr-alignment__icon" style={{ color: q.color, background: `${q.color}14` }}>{q.icon}</span>
                <div className="gr-alignment__text">
                  <span className="gr-alignment__qual-label" style={{ color: q.color }}>{q.label}</span>
                  <span className="gr-alignment__qual-desc">{q.desc}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VelocityCard() {
  return (
    <div className="gr-pattern-card">
      <p className="gr-pattern-card__title">Growth Velocity</p>
      <p className="gr-pattern-card__desc">Rate of developmental acceleration per domain (points/term)</p>
      <VelocityChart />
    </div>
  );
}

function getStabilityQual(s: number) {
  if (s >= 0.85) return { label: 'Highly Consistent', desc: 'Reliable across all contexts', color: '#059669', icon: '●' };
  if (s >= 0.7) return { label: 'Steady', desc: 'Generally consistent with minor variance', color: '#6366f1', icon: '◉' };
  if (s >= 0.55) return { label: 'Variable', desc: 'Performance shifts between contexts', color: '#f59e0b', icon: '◎' };
  return { label: 'Developing', desc: 'Significant fluctuation — needs more exposure', color: '#ef4444', icon: '○' };
}

function StabilityCard() {
  const data = MOCK_STUDENT_PROFILE.crossDomainPatterns.stability;
  return (
    <div className="gr-pattern-card">
      <p className="gr-pattern-card__title">Performance Stability</p>
      <p className="gr-pattern-card__desc">Consistency across different studio types and constraints</p>
      <div className="gr-alignment">
        {data.map(s => {
          const meta = DOMAIN_META[s.domainCode];
          const q = getStabilityQual(s.stability);
          return (
            <div key={s.domainCode} className="gr-alignment__row" style={{ '--domain-color': meta.color } as React.CSSProperties}>
              <span className="gr-alignment__label">{meta.label}</span>
              <div className="gr-alignment__qual">
                <span className="gr-alignment__icon" style={{ color: q.color, background: `${q.color}14` }}>{q.icon}</span>
                <div className="gr-alignment__text">
                  <span className="gr-alignment__qual-label" style={{ color: q.color }}>{q.label}</span>
                  <span className="gr-alignment__qual-desc">{q.desc}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getCoherenceQual(c: number) {
  if (c >= 0.85) return { label: 'Strong Coherence', desc: 'Values and behaviors are deeply aligned — clear sense of self guiding action', color: '#059669' };
  if (c >= 0.7) return { label: 'Developing Coherence', desc: 'Emerging alignment between stated values and observed behavior patterns', color: '#6366f1' };
  if (c >= 0.5) return { label: 'Partial Coherence', desc: 'Some disconnect between articulated identity and day-to-day actions', color: '#f59e0b' };
  return { label: 'Exploring', desc: 'Identity still forming — behavior patterns not yet consistent with stated values', color: '#ef4444' };
}

function getTransferQual(c: number) {
  if (c >= 0.9) return { label: 'Highly Transferable', color: '#059669' };
  if (c >= 0.75) return { label: 'Transferable', color: '#6366f1' };
  if (c >= 0.6) return { label: 'Context-Dependent', color: '#f59e0b' };
  return { label: 'Situation-Specific', color: '#ef4444' };
}

function CoherenceCard() {
  const coherence = MOCK_STUDENT_PROFILE.crossDomainPatterns.identityBehaviorCoherence;
  const transfers = MOCK_STUDENT_PROFILE.crossDomainPatterns.transferability;
  const q = getCoherenceQual(coherence);
  return (
    <div className="gr-pattern-card">
      <p className="gr-pattern-card__title">Identity–Behavior Coherence</p>
      <div className="gr-qual-banner" style={{ '--qual-color': q.color } as React.CSSProperties}>
        <span className="gr-qual-banner__label">{q.label}</span>
        <span className="gr-qual-banner__desc">{q.desc}</span>
      </div>
      <p className="gr-pattern-card__title" style={{ marginTop: '0.75rem' }}>Top Transferable Skills</p>
      <div className="gr-alignment">
        {transfers
          .sort((a, b) => b.crossContextConsistency - a.crossContextConsistency)
          .slice(0, 4)
          .map(t => {
            const skill = getSkillById(t.skillId);
            const dmeta = skill ? DOMAIN_META[skill.domain] : DOMAIN_META.CRE;
            const tq = getTransferQual(t.crossContextConsistency);
            return (
              <div key={t.skillId} className="gr-alignment__row" style={{ '--domain-color': dmeta.color } as React.CSSProperties}>
                <span className="gr-alignment__label">{t.skillId}</span>
                <div className="gr-alignment__qual">
                  <span className="gr-alignment__icon" style={{ color: tq.color, background: `${tq.color}14` }}>◆</span>
                  <div className="gr-alignment__text">
                    <span className="gr-alignment__qual-label" style={{ color: tq.color }}>{tq.label}</span>
                    <span className="gr-alignment__qual-desc">{skill?.label ?? t.skillId} · {t.contextsObserved} contexts observed</span>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

// ── Tier 4: Synthesis ───────────────────────────────────────────────

function getSynthQual(value: number, type: 'adaptive' | 'coherence' | 'autonomy') {
  const thresholds = {
    adaptive: [
      { min: 80, label: 'Strong', desc: 'Makes sound decisions under uncertainty with minimal guidance', color: '#059669', icon: '◆' },
      { min: 65, label: 'Developing', desc: 'Growing comfort with ambiguity — still seeks validation on key choices', color: '#6366f1', icon: '◇' },
      { min: 50, label: 'Emerging', desc: 'Prefers structured options — needs support in open-ended scenarios', color: '#f59e0b', icon: '○' },
      { min: 0, label: 'Foundational', desc: 'Decision-making is highly dependent on external scaffolding', color: '#ef4444', icon: '·' },
    ],
    coherence: [
      { min: 80, label: 'Integrated', desc: 'Identity, values, and behavior form a coherent narrative', color: '#059669', icon: '●' },
      { min: 65, label: 'Forming', desc: 'Self-concept is crystallizing — actions increasingly reflect stated values', color: '#6366f1', icon: '◉' },
      { min: 50, label: 'Exploring', desc: 'Experimenting with identity — some tension between beliefs and actions', color: '#f59e0b', icon: '◎' },
      { min: 0, label: 'Early Stage', desc: 'Identity exploration is beginning — values and behavior not yet aligned', color: '#ef4444', icon: '○' },
    ],
    autonomy: [
      { min: 80, label: 'Self-Directed', desc: 'Independently seeks resources, sets goals, and self-corrects', color: '#059669', icon: '▲' },
      { min: 65, label: 'Semi-Autonomous', desc: 'Can self-direct with occasional checkpoints — growing independence', color: '#6366f1', icon: '△' },
      { min: 50, label: 'Guided', desc: 'Learns effectively with structure — building capacity for self-regulation', color: '#f59e0b', icon: '▽' },
      { min: 0, label: 'Dependent', desc: 'Relies heavily on instructor scaffolding and explicit direction', color: '#ef4444', icon: '▼' },
    ],
  };
  const levels = thresholds[type];
  return levels.find(l => value >= l.min) ?? levels[levels.length - 1];
}

function SynthesisSection() {
  const syn = MOCK_STUDENT_PROFILE.synthesis;
  const metrics: { label: string; value: number; type: 'adaptive' | 'coherence' | 'autonomy' }[] = [
    { label: 'Adaptive Decision-Making', value: syn.adaptiveDecisionMaking, type: 'adaptive' },
    { label: 'Identity Coherence Index', value: syn.identityCoherenceIndex, type: 'coherence' },
    { label: 'Learning Autonomy', value: syn.learningAutonomyIndicator, type: 'autonomy' },
  ];
  return (
    <div className="gr-synth-layout">
      <div className="gr-radar-card">
        <p className="gr-radar-card__title">Capability Signature Vector</p>
        <RadarChart values={syn.capabilitySignature} />
      </div>
      <div className="gr-synth-metrics">
        {metrics.map(m => {
          const q = getSynthQual(m.value, m.type);
          return (
            <div key={m.label} className="gr-synth-card">
              <div className="gr-synth-card__info">
                <p className="gr-synth-card__label">{m.label}</p>
                <div className="gr-synth-card__qual">
                  <span className="gr-synth-card__icon" style={{ color: q.color, background: `${q.color}14` }}>{q.icon}</span>
                  <span className="gr-synth-card__qual-label" style={{ color: q.color }}>{q.label}</span>
                </div>
              </div>
              <p className="gr-synth-card__desc">{q.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Page
// ═══════════════════════════════════════════════════════════════════════

export default function Growth() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedDomain, setExpandedDomain] = useState<DomainCode | null>(null);

  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const profile = MOCK_STUDENT_PROFILE;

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
        {/* Page header */}
        <div className="gr-header">
          <h1 className="gr-title">Growth Profile</h1>
          <p className="gr-subtitle">
            {profile.studentName} &middot; Grade {profile.gradeLevel} &middot; Longitudinal developmental trajectory
          </p>
        </div>

        {/* ── Hero: Overview line chart ── */}
        <section className="gr-section">
          <OverviewChart domains={profile.domainIndices} />
        </section>

        {/* ── Tier 2: Domain Index Cards ── */}
        <section className="gr-section">
          <h2 className="gr-section-title">Domain Indices</h2>
          <div className="gr-domains">
            {profile.domainIndices.map(d => (
              <DomainCard
                key={d.domainCode}
                d={d}
                expanded={expandedDomain === d.domainCode}
                onToggle={() => setExpandedDomain(prev => prev === d.domainCode ? null : d.domainCode)}
              />
            ))}
          </div>
        </section>

        {/* ── Tier 3: Cross-Domain Patterns ── */}
        <section className="gr-section">
          <h2 className="gr-section-title">Cross-Domain Patterns</h2>
          <div className="gr-patterns">
            <AlignmentCard />
            <VelocityCard />
            <StabilityCard />
            <CoherenceCard />
          </div>
        </section>

        {/* ── Tier 4: Developmental Synthesis ── */}
        <section className="gr-section">
          <h2 className="gr-section-title">Developmental Synthesis</h2>
          <SynthesisSection />
        </section>
        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

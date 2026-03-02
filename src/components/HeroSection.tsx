import { useEffect, useState } from 'react';
import './HeroSection.css';

const STAKEHOLDERS = [
  {
    id: 'student',
    label: 'Student',
    tagline: 'Direction',
    accent: '#6366f1',
    // Graduation cap
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
      </svg>
    ),
    // Position on circle: top (12 o'clock)
    angle: -90,
  },
  {
    id: 'parent',
    label: 'Parent',
    tagline: 'Reassurance',
    accent: '#a78bfa',
    // Two people (family)
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    angle: 0, // right (3 o'clock)
  },
  {
    id: 'counselor',
    label: 'Counselor',
    tagline: 'Evidence',
    accent: '#06b6d4',
    // Compass
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    angle: 180, // left (9 o'clock)
  },
  {
    id: 'school',
    label: 'School',
    tagline: 'Scale & Impact',
    accent: '#f472b6',
    // Building columns
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="10" width="16" height="11" rx="1" />
        <path d="M12 3 2 10h20z" />
        <path d="M8 14v4M12 14v4M16 14v4" />
      </svg>
    ),
    angle: 90, // bottom (6 o'clock)
  },
];

interface HeroSectionProps {
  onSignIn: () => void;
  onCreateAccount: () => void;
}

export default function HeroSection({ onSignIn, onCreateAccount }: HeroSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero-opening">
      <div className="hero-opening-bg" />
      <div className="hero-opening-glow hero-opening-glow--1" />
      <div className="hero-opening-glow hero-opening-glow--2" />
      <div className="hero-opening-dots" />

      <div className={`hero-split ${loaded ? 'loaded' : ''}`}>
        {/* Left — text */}
        <div className="hero-text">
          <span className="hero-opening-label">PLATFORM INTELLIGENCE</span>
          <h1 className="hero-opening-title">
            All Your Growth.<br />
            <span className="hero-opening-gradient">Finally Intelligent.</span>
          </h1>
          <p className="hero-opening-body">
            The Lycée National Intelligence Platform transforms years of student development
            into measurable clarity for students, families, counselors, and schools.
          </p>
          <div className="hero-opening-ctas">
            <button onClick={onCreateAccount} className="hero-btn-primary">
              Create Account
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button onClick={onSignIn} className="hero-btn-secondary">
              Sign In
            </button>
          </div>
        </div>

        {/* Right — circular node graph */}
        <div className="hero-graphic" aria-hidden="true">
          <svg className="hero-graph" viewBox="0 0 400 400" fill="none">
            {/* Orbital ring */}
            <circle cx="200" cy="200" r="140" stroke="url(#ring-grad)" strokeWidth="1" strokeDasharray="6 4" opacity="0.5" />
            <circle cx="200" cy="200" r="140" stroke="url(#ring-grad)" strokeWidth="0.5" opacity="0.2" />

            {/* Edges from center to each node */}
            {STAKEHOLDERS.map((s) => {
              const rad = (s.angle * Math.PI) / 180;
              const nx = 200 + 140 * Math.cos(rad);
              const ny = 200 + 140 * Math.sin(rad);
              return (
                <line
                  key={`edge-${s.id}`}
                  x1="200" y1="200"
                  x2={nx} y2={ny}
                  stroke={s.accent}
                  strokeWidth="1"
                  strokeDasharray="4 3"
                  opacity="0.3"
                  className="hero-graph__edge"
                />
              );
            })}

            {/* Cross-edges between adjacent nodes */}
            {STAKEHOLDERS.map((s, i) => {
              const next = STAKEHOLDERS[(i + 1) % STAKEHOLDERS.length];
              const r1 = (s.angle * Math.PI) / 180;
              const r2 = (next.angle * Math.PI) / 180;
              return (
                <line
                  key={`cross-${s.id}`}
                  x1={200 + 140 * Math.cos(r1)} y1={200 + 140 * Math.sin(r1)}
                  x2={200 + 140 * Math.cos(r2)} y2={200 + 140 * Math.sin(r2)}
                  stroke="rgba(99,102,241,0.08)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              );
            })}

            {/* Animated pulse rings on center */}
            <circle cx="200" cy="200" r="16" fill="url(#hub-grad)" />
            <circle cx="200" cy="200" r="16" stroke="#6366f1" strokeWidth="0.5" opacity="0.3" className="hero-graph__pulse" />
            <circle cx="200" cy="200" r="16" stroke="#6366f1" strokeWidth="0.5" opacity="0.2" className="hero-graph__pulse hero-graph__pulse--2" />

            {/* Center label */}
            <text x="200" y="204" textAnchor="middle" fill="#4338ca" fontSize="7" fontWeight="700" letterSpacing="0.1em">WG</text>

            {/* Gradient defs */}
            <defs>
              <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ede9fe" />
                <stop offset="100%" stopColor="#e0e7ff" />
              </radialGradient>
              <linearGradient id="ring-grad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Stakeholder nodes positioned around the circle */}
          {STAKEHOLDERS.map((s, i) => {
            const rad = (s.angle * Math.PI) / 180;
            const pctX = 50 + 35 * Math.cos(rad);
            const pctY = 50 + 35 * Math.sin(rad);
            return (
              <div
                key={s.id}
                className="hero-node"
                style={{
                  '--node-accent': s.accent,
                  '--node-x': `${pctX}%`,
                  '--node-y': `${pctY}%`,
                  animationDelay: `${i * 0.5}s`,
                } as React.CSSProperties}
              >
                <div className="hero-node__icon" style={{ color: s.accent }}>
                  {s.icon}
                </div>
                <span className="hero-node__label">{s.label}</span>
                <span className="hero-node__tagline" style={{ color: s.accent }}>{s.tagline}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

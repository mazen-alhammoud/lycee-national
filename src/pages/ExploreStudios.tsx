import { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import './StudentDashboard.css';
import './ExplorePage.css';
import des601Cover from '../assets/DES 601.jpg';
import des602Cover from '../assets/DES 602.webp';
import des603Cover from '../assets/DES 603.png';
import des604Cover from '../assets/DES 604.webp';
import des605Cover from '../assets/DES 605.webp';
import des606Cover from '../assets/DES 606.png';
import eng601Cover from '../assets/ENG 601.webp';
import eng602Cover from '../assets/ENG 602.jpg';
import eng603Cover from '../assets/ENG 603.avif';
import eng604Cover from '../assets/ENG 604.jpg';
import eng605Cover from '../assets/ENG 605.webp';
import bus601Cover from '../assets/BUS 601.jpg';
import bus602Cover from '../assets/BUS 602.jpeg';
import med601Cover from '../assets/MED 601.jpg';
import psy601Cover from '../assets/PSY 601.avif';
import nut601Cover from '../assets/NUT 601.jpeg';
import law601Cover from '../assets/LAW 601.jpg';
import pol601Cover from '../assets/POL 601.jpg';
import lead601Cover from '../assets/LEAD 601.jpeg';
import edu601Cover from '../assets/EDU 601.webp';
import eth601Cover from '../assets/ETH 601.jpg';
import ai601Cover from '../assets/AI 601.png';
import ai602Cover from '../assets/AI 602.png';
import ai603Cover from '../assets/AI 603.png';

/* ══════════════════════════════════════════════════════════════════
   COVER IMAGES
   ══════════════════════════════════════════════════════════════════ */

const DOMAIN_GRADIENTS: Record<string, string> = {
  design:      'linear-gradient(135deg, #fbbf24 0%, #f59e0b 40%, #ec4899 100%)',
  engineering: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 40%, #06b6d4 100%)',
  business:    'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)',
  health:      'linear-gradient(135deg, #059669 0%, #10b981 40%, #34d399 100%)',
  law:         'linear-gradient(135deg, #4338ca 0%, #6366f1 50%, #818cf8 100%)',
  leadership:  'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 50%, #a78bfa 100%)',
  education:   'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #fb923c 100%)',
  ai:          'linear-gradient(135deg, #5b21b6 0%, #7c3aed 40%, #a855f7 100%)',
};

const DIM_COLORS: Record<string, string> = {
  'Creative Expression': '#d97706',
  'Systems & Critical Thinking': '#2563eb',
  'Identity Development': '#0891b2',
  'AI & Digital Fluency': '#7c3aed',
};

/* ══════════════════════════════════════════════════════════════════
   TYPES
   ══════════════════════════════════════════════════════════════════ */

interface Studio {
  code: string;
  title: string;
  image: string | null;
  weeks: number;
  description: string;
}

interface Domain {
  id: string;
  title: string;
  subtitle: string;
  dimension: string | null;
  format: string;
  studios: Studio[];
}

interface SelectedData {
  studio: Studio;
  domain: Domain;
}

/* ══════════════════════════════════════════════════════════════════
   STUDIO CATALOGUE — Age Band 16–17
   ══════════════════════════════════════════════════════════════════ */

const DOMAINS: Domain[] = [
  {
    id: 'design',
    title: 'Design What People Love',
    subtitle: 'Products, Media & Experiences',
    dimension: 'Creative Expression',
    format: 'Design Studio',
    studios: [
      {
        code: 'DES 601',
        title: 'Design an Object for a Modern Lifestyle',
        image: des601Cover,
        weeks: 8,
        description: "You\u2019ll design a physical product \u2014 from concept sketches to a functional prototype \u2014 that solves a real problem in everyday life. The studio emphasizes material choices, ergonomics, and the relationship between form and function.",
      },
      {
        code: 'DES 602',
        title: 'Redesign Your Favorite Restaurant or Cafe So It Finally Looks the Way It Should',
        image: des602Cover,
        weeks: 8,
        description: "You\u2019ll analyze a real restaurant or cafe, identify what\u2019s broken about the experience, and redesign it end-to-end \u2014 from spatial layout and lighting to menu structure and brand identity.",
      },
      {
        code: 'DES 603',
        title: 'Redesign Instagram or TikTok So It Works Better',
        image: des603Cover,
        weeks: 8,
        description: "You\u2019ll study how social media platforms shape behavior through design decisions, then propose and prototype a redesigned interface that better serves users without sacrificing engagement.",
      },
      {
        code: 'DES 604',
        title: 'Redesign an Interior Space People Actually Use',
        image: des604Cover,
        weeks: 8,
        description: "You\u2019ll work with a real interior space \u2014 a classroom, workspace, or public area \u2014 and redesign it using principles of spatial psychology, accessibility, and material design.",
      },
      {
        code: 'DES 605',
        title: 'Design a Fashion Collection That Represents a Way of Living',
        image: des605Cover,
        weeks: 10,
        description: "You\u2019ll develop a fashion collection that tells a story about a way of living, working through concept development, material selection, mood boards, and presentation design.",
      },
      {
        code: 'DES 606',
        title: 'Tell a Story That Changes How People See Something Familiar',
        image: des606Cover,
        weeks: 8,
        description: "You\u2019ll craft a multimedia narrative \u2014 film, essay, or interactive piece \u2014 that reframes something familiar and makes people reconsider what they thought they knew.",
      },
    ],
  },
  {
    id: 'engineering',
    title: 'Engineer the World',
    subtitle: 'Machines, Robotics & Intelligent Systems',
    dimension: 'Systems & Critical Thinking',
    format: 'Systems Lab',
    studios: [
      {
        code: 'ENG 601',
        title: 'Engineer a Robot That Cleans the Floor Alone',
        image: eng601Cover,
        weeks: 10,
        description: "You\u2019ll design and build an autonomous floor-cleaning robot from scratch, working through mechanical design, sensor integration, pathfinding algorithms, and real-world testing.",
      },
      {
        code: 'ENG 602',
        title: 'Fix My Feed: Design a TikTok Algorithm That Decides What People See',
        image: eng602Cover,
        weeks: 8,
        description: "You\u2019ll reverse-engineer how recommendation algorithms work, then design your own content-ranking system that balances engagement, fairness, and user wellbeing.",
      },
      {
        code: 'ENG 603',
        title: 'Build a Wearable That Understands the Human Body',
        image: eng603Cover,
        weeks: 8,
        description: "You\u2019ll design a wearable device that monitors biological signals \u2014 heart rate, movement, skin conductance \u2014 and translates that data into actionable health insights.",
      },
      {
        code: 'ENG 604',
        title: 'Engineer a Car You Can Predict, Not Just Build',
        image: eng604Cover,
        weeks: 8,
        description: "You\u2019ll build a predictive model for vehicle behavior using physics simulation and data analysis, learning how engineers design systems that can be understood before they\u2019re built.",
      },
      {
        code: 'ENG 605',
        title: 'Build a Smart Safety System That Detects Danger',
        image: eng605Cover,
        weeks: 8,
        description: "You\u2019ll engineer a system that uses sensors and machine learning to detect environmental dangers \u2014 from gas leaks to structural stress \u2014 and trigger appropriate responses.",
      },
    ],
  },
  {
    id: 'business',
    title: 'Money, Business & Making Things Grow',
    subtitle: 'Strategy, Investment & Decision-Making',
    dimension: null,
    format: 'Strategy Studio',
    studios: [
      {
        code: 'BUS 601',
        title: 'Build the Pitch: Turn an Idea Into a Business Story',
        image: bus601Cover,
        weeks: 6,
        description: "You\u2019ll take a raw idea and develop it into a complete business pitch \u2014 financial model, market analysis, competitive positioning, and a presentation that could convince real investors.",
      },
      {
        code: 'BUS 602',
        title: 'Invest or Walk Away: How Investors Decide Under Uncertainty',
        image: bus602Cover,
        weeks: 6,
        description: "You\u2019ll analyze real investment scenarios, weigh risk against return, and make defend-or-walk decisions under genuine uncertainty \u2014 the way professional investors operate every day.",
      },
    ],
  },
  {
    id: 'health',
    title: 'Heal, Hack & Understand the Body',
    subtitle: 'Human Systems & Biological Thinking',
    dimension: null,
    format: 'Inquiry Seminar',
    studios: [
      {
        code: 'MED 601',
        title: 'The Human Body as a System: How the Body Really Works',
        image: med601Cover,
        weeks: 10,
        description: "You\u2019ll study the human body as an integrated system \u2014 cardiovascular, nervous, immune, endocrine \u2014 and learn to think about health the way clinicians do: in systems, not symptoms.",
      },
      {
        code: 'PSY 601',
        title: "Love, Attachment & the Mind \u2014 How Psychology Explains Human Relationships",
        image: psy601Cover,
        weeks: 8,
        description: "You\u2019ll explore the psychology of human relationships through attachment theory, emotion regulation, and social cognition \u2014 understanding why people connect, conflict, and care.",
      },
      {
        code: 'NUT 601',
        title: 'Weight, Energy & Health: How the Body Regulates Itself',
        image: nut601Cover,
        weeks: 6,
        description: "You\u2019ll study how the body regulates weight, energy, and metabolism \u2014 cutting through popular myths with real science about nutrition, hormones, and metabolic health.",
      },
    ],
  },
  {
    id: 'law',
    title: 'Power, Law & Changing Society',
    subtitle: 'Judgment, Ethics & Global Systems',
    dimension: 'Identity Development',
    format: 'Case Simulation',
    studios: [
      {
        code: 'LAW 601',
        title: 'The Case Is Open: Argue It in Court or Lose It',
        image: law601Cover,
        weeks: 8,
        description: "You\u2019ll prepare and argue a legal case \u2014 conducting research, building arguments, cross-examining evidence, and presenting before a simulated court. Win or lose on the strength of your reasoning.",
      },
      {
        code: 'POL 601',
        title: 'Inside the Security Council: Diplomacy, Power, and Global Trade-Offs',
        image: pol601Cover,
        weeks: 8,
        description: "You\u2019ll simulate a UN Security Council session, navigating diplomacy, power dynamics, and global trade-offs while representing a nation\u2019s interests under real pressure.",
      },
      {
        code: 'ETH 601',
        title: 'Right or Wrong? Deciding the Hard Cases of Modern Life',
        image: eth601Cover,
        weeks: 8,
        description: "You\u2019ll confront real ethical dilemmas \u2014 medical, technological, social \u2014 where there are no easy answers, and develop the frameworks to reason through them with clarity and integrity.",
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Lead, Persuade & Work With People',
    subtitle: 'Organizational Leadership',
    dimension: null,
    format: 'Case Simulation',
    studios: [
      {
        code: 'LEAD 601',
        title: "Act Like a Management Consultant: Fix a Company That\u2019s Failing",
        image: lead601Cover,
        weeks: 8,
        description: "You\u2019ll be dropped into a failing company scenario and tasked with diagnosing what\u2019s wrong, building a turnaround strategy, and presenting your recommendations \u2014 the way real management consultants operate under pressure.",
      },
    ],
  },
  {
    id: 'education',
    title: 'Teach, Design & Shape Learning',
    subtitle: 'Learning Sciences & Educational Design',
    dimension: null,
    format: 'Design Lab',
    studios: [
      {
        code: 'EDU 601',
        title: 'Design a Learning Experience That Actually Works',
        image: edu601Cover,
        weeks: 8,
        description: "You\u2019ll design a complete learning experience from scratch \u2014 defining objectives, structuring activities, building assessments, and testing whether your design actually produces learning.",
      },
    ],
  },
  {
    id: 'ai',
    title: 'Build the Future',
    subtitle: 'AI, Technology & Intelligent Systems',
    dimension: 'AI & Digital Fluency',
    format: 'Technical Studio',
    studios: [
      {
        code: 'AI 601',
        title: 'How Machines Learn: An Introduction to Artificial Intelligence',
        image: ai601Cover,
        weeks: 10,
        description: "You\u2019ll build and train machine learning models from the ground up, understanding how algorithms learn from data, make predictions, and sometimes get things dangerously wrong.",
      },
      {
        code: 'AI 602',
        title: 'Who Controls the Algorithm? AI Ethics, Power & Policy',
        image: ai602Cover,
        weeks: 8,
        description: "You\u2019ll investigate who controls the algorithms that shape daily life \u2014 from hiring to healthcare \u2014 and develop policy frameworks for governing AI responsibly.",
      },
      {
        code: 'AI 603',
        title: 'Prompting Intelligence: How to Use AI Well (and Not Be Fooled by It)',
        image: ai603Cover,
        weeks: 6,
        description: "You\u2019ll master the art and science of prompting AI systems, learning to extract genuine value from language models while understanding their limitations, biases, and failure modes.",
      },
    ],
  },
];

/* ══════════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ══════════════════════════════════════════════════════════════════ */

function ExploreHeader() {
  return (
    <header className="ex-header">
      <span className="ex-header-badge">Age Band 16&#8211;17</span>
      <h1 className="ex-header-title">Fields You Can Grow Into</h1>
      <p className="ex-header-subtitle">
        Pre-university studios organized by intellectual domain.
      </p>
    </header>
  );
}

function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="ex-search">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="ex-search-icon">
        <circle cx="9" cy="9" r="6" />
        <path d="M13.5 13.5L17 17" />
      </svg>
      <input
        type="text"
        className="ex-search-input"
        placeholder="Search studios by name or code..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

function StudioCard({ studio, gradient, onClick }: { studio: Studio; gradient: string; onClick: () => void }) {
  const coverStyle = studio.image
    ? { backgroundImage: `url(${studio.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : { background: gradient };

  return (
    <div className="ex-card" onClick={onClick} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') onClick(); }}>
      <div className="ex-card-cover">
        <div className="ex-card-cover-img" style={coverStyle} />
        <span className="ex-card-code">{studio.code}</span>
      </div>
      <div className="ex-card-body">
        <h3 className="ex-card-title">{studio.title}</h3>
      </div>
    </div>
  );
}

function DomainSection({ domain, onSelect }: { domain: Domain; onSelect: (d: SelectedData) => void }) {
  const dimColor = domain.dimension ? DIM_COLORS[domain.dimension] : null;
  const gradient = DOMAIN_GRADIENTS[domain.id];

  return (
    <section className="ex-domain">
      <div className="ex-domain-header">
        <div>
          <h2 className="ex-domain-title">{domain.title}</h2>
          <p className="ex-domain-subtitle">{domain.subtitle}</p>
        </div>
        {domain.dimension && dimColor && (
          <span
            className="ex-domain-dim"
            style={{
              color: dimColor,
              background: dimColor + '0d',
              borderColor: dimColor + '22',
            }}
          >
            {domain.dimension}
          </span>
        )}
      </div>
      <div className="ex-grid">
        {domain.studios.map(s => (
          <StudioCard
            key={s.code}
            studio={s}
            gradient={gradient}
            onClick={() => onSelect({ studio: s, domain })}
          />
        ))}
      </div>
    </section>
  );
}

/* ── Workshop Detail Overlay ── */

function WorkshopOverlay({ data, onClose }: { data: SelectedData; onClose: () => void }) {
  const { studio, domain } = data;
  const gradient = DOMAIN_GRADIENTS[domain.id];
  const dimColor = domain.dimension ? DIM_COLORS[domain.dimension] : null;

  const coverStyle = studio.image
    ? { backgroundImage: `url(${studio.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : { background: gradient };

  return (
    <>
      <div className="ex-overlay-backdrop" onClick={onClose} />
      <aside className="ex-overlay" role="dialog" aria-label={studio.title}>
        <div className="ex-overlay-cover" style={coverStyle}>
          <span className="ex-overlay-cover-code">{studio.code}</span>
        </div>

        <div className="ex-overlay-content">
          <button className="ex-overlay-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>

          <span className="ex-overlay-domain">{domain.title}</span>
          <h2 className="ex-overlay-title">{studio.title}</h2>
          <p className="ex-overlay-desc">{studio.description}</p>

          <div className="ex-overlay-divider" />

          <div className="ex-overlay-details">
            <div className="ex-overlay-detail">
              <span className="ex-overlay-detail-label">Format</span>
              <span className="ex-overlay-detail-value">{domain.format}</span>
            </div>
            <div className="ex-overlay-detail">
              <span className="ex-overlay-detail-label">Duration</span>
              <span className="ex-overlay-detail-value">{`${studio.weeks} weeks`}</span>
            </div>
          </div>

          {domain.dimension && dimColor && (
            <>
              <div className="ex-overlay-divider" />
              <div className="ex-overlay-dim-section">
                <span className="ex-overlay-detail-label">Primary Dimension</span>
                <span
                  className="ex-overlay-dim-pill"
                  style={{
                    color: dimColor,
                    background: dimColor + '0d',
                    borderColor: dimColor + '22',
                  }}
                >
                  {domain.dimension}
                </span>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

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

/* ══════════════════════════════════════════════════════════════════
   MAIN
   ══════════════════════════════════════════════════════════════════ */

export default function ExploreStudios() {
  const { user, fullName, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<SelectedData | null>(null);

  const handleClose = useCallback(() => setSelected(null), []);
  const handleSignOut = async () => { await signOut(); navigate('/'); };
  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, handleClose]);

  const filteredDomains = useMemo(() => {
    if (!search.trim()) return DOMAINS;
    const q = search.toLowerCase().trim();
    return DOMAINS
      .map(domain => ({
        ...domain,
        studios: domain.studios.filter(s =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().replace(/\s/g, '').includes(q.replace(/\s/g, ''))
        ),
      }))
      .filter(domain => domain.studios.length > 0);
  }, [search]);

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
        <div className="ex-page">
          <ExploreHeader />
          <SearchBar value={search} onChange={setSearch} />
          <div className="ex-domains">
            {filteredDomains.map(domain => (
              <DomainSection key={domain.id} domain={domain} onSelect={setSelected} />
            ))}
            {filteredDomains.length === 0 && (
              <div className="ex-empty">
                <p className="ex-empty-text">No studios match your search.</p>
              </div>
            )}
          </div>

          {selected && (
            <WorkshopOverlay data={selected} onClose={handleClose} />
          )}
        </div>
        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

import { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import lyceeLogo from '../assets/lycee-logo-2020-200.png';
import wgLogo from '../assets/weguide-logo.svg';
import { WEEKS, QUIZ_DATA, type PhaseItem, type QuizQuestion, type SuggestedResource } from '../data/eng603';
import './StudentDashboard.css';
import './WeekDetail.css';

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

function PhaseItemIcon({ type, done }: { type: PhaseItem['type']; done?: boolean }) {
  const color = done ? '#059669' : '#6366f1';
  const s = 16;
  switch (type) {
    case 'question':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>);
    case 'reading':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>);
    case 'video':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>);
    case 'lab':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6v7l4 9H5l4-9V3z" /><line x1="9" y1="3" x2="15" y2="3" /></svg>);
    case 'activity':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>);
    case 'quiz':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>);
    case 'discussion':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>);
    case 'submission':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>);
    case 'reflection':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>);
    case 'peer-review':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
    case 'presentation':
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>);
  }
}

const LETTERS = ['A', 'B', 'C', 'D'];

/* ══════════════════════════════════════════════════════════════════
   QUIZ COMPONENT
   ══════════════════════════════════════════════════════════════════ */

function QuizView({
  phase,
  questions,
  onExit,
}: {
  phase: 'pre' | 'post';
  questions: QuizQuestion[];
  onExit: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const q = questions[current];
  const total = questions.length;
  const answered = answers[current] !== undefined;

  const score = submitted
    ? questions.reduce((s, qq, i) => s + (answers[i] === qq.correctAnswer ? 1 : 0), 0)
    : 0;

  function handleSelect(optionIdx: number) {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [current]: optionIdx }));
  }

  function handleNext() {
    if (current < total - 1) {
      setCurrent(c => c + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleBack() {
    if (current > 0) {
      setCurrent(c => c - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSubmit() {
    setSubmitted(true);
    setCurrent(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setCurrent(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── Results view ── */
  if (submitted) {
    const pct = Math.round((score / total) * 100);
    const r = 48;
    const circ = 2 * Math.PI * r;
    const msg = pct >= 80 ? 'Great job!' : pct >= 60 ? 'Good effort!' : 'Keep studying!';

    return (
      <div className="wd-results">
        {/* Score card */}
        <div className="wd-results-card">
          <div className="wd-results-score-ring">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="6" />
              <circle
                cx="60" cy="60" r={r} fill="none"
                stroke={pct >= 80 ? '#059669' : pct >= 60 ? '#f59e0b' : '#ef4444'}
                strokeWidth="6" strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - pct / 100)}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="wd-results-score-center">
              <span className="wd-results-score-value">{score}/{total}</span>
            </div>
          </div>
          <h2 className="wd-results-title">{msg}</h2>
          <p className="wd-results-subtitle">
            You scored {pct}% on the {phase === 'pre' ? 'Pre-Studio' : 'Post-Studio'} quiz.
          </p>
        </div>

        {/* Breakdown */}
        <div className="wd-results-breakdown">
          <h3 className="wd-results-breakdown-title">Question Breakdown</h3>
          <ul className="wd-results-breakdown-list">
            {questions.map((qq, i) => {
              const correct = answers[i] === qq.correctAnswer;
              return (
                <li key={i} className="wd-results-breakdown-item">
                  <div className="wd-results-breakdown-icon">
                    {correct ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    )}
                  </div>
                  <div className="wd-results-breakdown-content">
                    <span className={`wd-results-breakdown-text ${!correct ? 'wd-results-breakdown-text--wrong' : ''}`}>
                      {qq.text}
                    </span>
                    {qq.tag && (
                      <span className={`wd-tag wd-tag--${qq.level ?? 'B'}`}>
                        {qq.tag} {qq.level === 'A' ? '· Foundational' : qq.level === 'C' ? '· Advanced' : '· Developing'}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Actions */}
        <div className="wd-results-actions">
          <button className="wd-results-btn wd-results-btn--primary" onClick={onExit}>
            Back to Week
          </button>
          <button className="wd-results-btn wd-results-btn--secondary" onClick={handleRetry}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  /* ── Question view ── */
  return (
    <div className="wd-quiz-view">
      <div className="wd-quiz-topbar">
        <button className="wd-quiz-exit" onClick={onExit}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Exit Quiz
        </button>
        <span className={`wd-quiz-label wd-quiz-label--${phase}`}>
          {phase === 'pre' ? 'Pre-Studio' : 'Post-Studio'} Quiz
        </span>
        <span className="wd-quiz-counter">Question {current + 1} of {total}</span>
      </div>

      <div className="wd-quiz-progress">
        <div className="wd-quiz-progress-fill" style={{ width: `${((current + 1) / total) * 100}%` }} />
      </div>

      <div className="wd-quiz-question">
        <div className="wd-quiz-question-num">Question {current + 1}</div>
        <p className="wd-quiz-question-text">{q.text}</p>

        <div className="wd-quiz-options">
          {q.options.map((opt, oi) => {
            let cls = 'wd-quiz-option';
            if (answers[current] === oi) cls += ' wd-quiz-option--selected';
            return (
              <button key={oi} className={cls} onClick={() => handleSelect(oi)}>
                <span className="wd-quiz-option-letter">{LETTERS[oi]}</span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="wd-quiz-nav">
        <button
          className="wd-quiz-nav-btn wd-quiz-nav-btn--back"
          disabled={current === 0}
          onClick={handleBack}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          Back
        </button>
        {current < total - 1 ? (
          <button
            className="wd-quiz-nav-btn wd-quiz-nav-btn--next"
            disabled={!answered}
            onClick={handleNext}
          >
            Next
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        ) : (
          <button
            className="wd-quiz-nav-btn wd-quiz-nav-btn--next"
            disabled={Object.keys(answers).length < total}
            onClick={handleSubmit}
          >
            Submit
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
          </button>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════════ */

export default function WeekDetail() {
  const { weekNumber } = useParams<{ weekNumber: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, fullName, signOut } = useAuth();

  const weekNum = Number(weekNumber);
  const week = WEEKS.find(w => w.number === weekNum);
  const quizzes = QUIZ_DATA[weekNum];

  const [view, setView] = useState<'content' | 'quiz'>('content');
  const [activeQuiz, setActiveQuiz] = useState<'pre' | 'post' | null>(null);
  const [inStudioAnswers, setInStudioAnswers] = useState<Record<number, number>>({});
  const [expandedQ, setExpandedQ] = useState<number | null>(null);

  const handleSignOut = async () => { await signOut(); navigate('/'); };
  const isActive = (path: string) => location.pathname === path;
  const initials = getInitials(fullName, user?.email);

  if (!week) {
    return (
      <div className="sd-layout">
        <main className="sd-main" style={{ paddingTop: '6rem', textAlign: 'center' }}>
          <p>Week not found.</p>
          <button className="sd-back" onClick={() => navigate('/studio/eng-603')}>Back to ENG 603</button>
          <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
      </div>
    );
  }

  function startQuiz(phase: 'pre' | 'post') {
    setActiveQuiz(phase);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function exitQuiz() {
    setView('content');
    setActiveQuiz(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const statusLabel = week.status === 'completed' ? 'Completed' : week.status === 'current' ? 'In Progress' : 'Locked';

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

      {/* ── Main ── */}
      <main className="sd-main">
        {view === 'content' ? (
          <>
            {/* Back */}
            <button className="sd-back" onClick={() => navigate('/studio/eng-603')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
              Back to ENG 603
            </button>

            {/* Hero */}
            <div className="wd-hero">
              <div className="wd-hero-top">
                <span className="wd-hero-week">Week {week.number}</span>
                <span className={`wd-hero-status wd-hero-status--${week.status}`}>{statusLabel}</span>
              </div>
              <h1 className="wd-hero-title">{week.title}</h1>
              <p className="wd-hero-desc">{week.description}</p>
            </div>

            {/* Intro */}
            {week.intro && (
              <div className="wd-intro">
                <h2 className="wd-intro-title">What you'll cover this week</h2>
                <p className="wd-intro-text">{week.intro}</p>

                {/* Suggested Readings */}
                {week.suggestedReadings && week.suggestedReadings.length > 0 && (
                  <div className="wd-intro-resources">
                    <h3 className="wd-intro-resources-title">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                      Suggested Readings
                    </h3>
                    <ul className="wd-intro-resources-list">
                      {week.suggestedReadings.map((r, i) => (
                        <li key={i} className="wd-intro-resource-item">
                          <span className="wd-intro-resource-name">{r.title}</span>
                          {r.author && <span className="wd-intro-resource-meta">{r.author}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Suggested Videos */}
                {week.suggestedVideos && week.suggestedVideos.length > 0 && (
                  <div className="wd-intro-resources">
                    <h3 className="wd-intro-resources-title">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      Suggested Videos
                    </h3>
                    <ul className="wd-intro-resources-list">
                      {week.suggestedVideos.map((v, i) => (
                        <li key={i} className="wd-intro-resource-item">
                          <span className="wd-intro-resource-name">{v.title}</span>
                          {v.duration && <span className="wd-intro-resource-duration">{v.duration}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Sections */}
            <div className="wd-sections">
              {/* Pre-Studio quiz card */}
              <div className="wd-quiz-card">
                <div className="wd-quiz-card-icon wd-quiz-card-icon--pre">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className="wd-quiz-card-info">
                  <div className="wd-quiz-card-label wd-quiz-card-label--pre">Pre-Studio</div>
                  <div className="wd-quiz-card-title">Pre-Studio Questions</div>
                  <div className="wd-quiz-card-subtitle">10 multiple choice questions</div>
                </div>
                <div className="wd-quiz-card-action">
                  {week.status === 'locked' ? (
                    <span className="wd-quiz-completed-badge" style={{ color: '#9ca3af', background: 'rgba(156,163,175,0.08)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                      Locked
                    </span>
                  ) : (
                    <button className="wd-quiz-start-btn wd-quiz-start-btn--pre" onClick={() => startQuiz('pre')}>
                      Start Quiz
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                    </button>
                  )}
                </div>
              </div>

              {/* In-Studio container */}
              <div className="wd-instudio">
                <div className="wd-instudio-header">
                  <div className="wd-instudio-header-left">
                    <span className="wd-instudio-badge">In-Studio</span>
                    <h2 className="wd-instudio-title">Questions & Exercises</h2>
                  </div>
                  <span className="wd-instudio-progress">{Object.keys(inStudioAnswers).length}/{quizzes?.inStudio.length ?? 0} answered</span>
                </div>
                <div className="wd-instudio-questions">
                  {quizzes?.inStudio.map((q, qi) => {
                    const isOpen = expandedQ === qi;
                    const answered = inStudioAnswers[qi] !== undefined;
                    return (
                      <div key={q.id} className={`wd-instudio-qcard ${isOpen ? 'wd-instudio-qcard--open' : ''}`}>
                        <button
                          className="wd-instudio-qcard-toggle"
                          onClick={() => setExpandedQ(isOpen ? null : qi)}
                        >
                          <div className="wd-instudio-qcard-toggle-left">
                            <span className="wd-instudio-qcard-num">Question {qi + 1}</span>
                            {answered && (
                              inStudioAnswers[qi] === q.correctAnswer
                                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            )}
                          </div>
                          <svg className={`wd-instudio-qcard-chevron ${isOpen ? 'wd-instudio-qcard-chevron--open' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </button>
                        {isOpen && (
                          <div className="wd-instudio-qcard-body">
                            <p className="wd-instudio-qcard-text">{q.text}</p>
                            <div className="wd-instudio-qcard-options">
                              {q.options.map((opt, oi) => {
                                const selected = inStudioAnswers[qi] === oi;
                                const revealed = inStudioAnswers[qi] !== undefined;
                                const isCorrect = oi === q.correctAnswer;
                                let cls = 'wd-instudio-qcard-option';
                                if (selected) cls += revealed && isCorrect ? ' wd-instudio-qcard-option--correct' : revealed ? ' wd-instudio-qcard-option--incorrect' : ' wd-instudio-qcard-option--selected';
                                else if (revealed && isCorrect) cls += ' wd-instudio-qcard-option--correct';
                                if (revealed) cls += ' wd-instudio-qcard-option--disabled';
                                return (
                                  <button
                                    key={oi}
                                    className={cls}
                                    disabled={revealed}
                                    onClick={() => setInStudioAnswers(prev => ({ ...prev, [qi]: oi }))}
                                  >
                                    <span className="wd-instudio-qcard-letter">{LETTERS[oi]}</span>
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {answered && (
                              <>
                                <div className={`wd-instudio-qcard-feedback ${inStudioAnswers[qi] === q.correctAnswer ? 'wd-instudio-qcard-feedback--correct' : 'wd-instudio-qcard-feedback--incorrect'}`}>
                                  {inStudioAnswers[qi] === q.correctAnswer ? (
                                    <>
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                      Correct!
                                    </>
                                  ) : (
                                    <>
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                      Incorrect — the answer is {LETTERS[q.correctAnswer]}
                                    </>
                                  )}
                                </div>
                                {q.tag && (
                                  <span className={`wd-tag wd-tag--${q.level ?? 'B'}`}>
                                    {q.tag} {q.level === 'A' ? '· Foundational' : q.level === 'C' ? '· Advanced' : '· Developing'}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Post-Studio quiz card */}
              <div className="wd-quiz-card">
                <div className="wd-quiz-card-icon wd-quiz-card-icon--post">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <div className="wd-quiz-card-info">
                  <div className="wd-quiz-card-label wd-quiz-card-label--post">Post-Studio</div>
                  <div className="wd-quiz-card-title">Post-Studio Questions</div>
                  <div className="wd-quiz-card-subtitle">10 multiple choice questions</div>
                </div>
                <div className="wd-quiz-card-action">
                  {week.status === 'locked' ? (
                    <span className="wd-quiz-completed-badge" style={{ color: '#9ca3af', background: 'rgba(156,163,175,0.08)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                      Locked
                    </span>
                  ) : (
                    <button className="wd-quiz-start-btn wd-quiz-start-btn--post" onClick={() => startQuiz('post')}>
                      Start Quiz
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          /* ── Quiz view ── */
          quizzes && activeQuiz && (
            <QuizView
              phase={activeQuiz}
              questions={activeQuiz === 'pre' ? quizzes.preStudio : quizzes.postStudio}
              onExit={exitQuiz}
            />
          )
        )}
        <footer className="sd-powered-footer">
          <span>Powered by</span>
          <img src={wgLogo} alt="WeGuide" />
        </footer>
      </main>
    </div>
  );
}

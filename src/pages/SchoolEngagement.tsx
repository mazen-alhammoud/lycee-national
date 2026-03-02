import { DOMAIN_META } from '../data/growthFramework';
import { MOCK_STUDENTS, SCHOOL_COUNSELORS, RECENT_SCHOOL_ACTIVITY } from '../data/schoolData';
import SchoolShell from '../components/SchoolShell';
import {
  studentInitials, EVENT_COLORS, daysAgo,
  avgCompletion, badgeLeaderboard,
} from '../components/schoolComponents';

// ═══════════════════════════════════════════════════════════════════════
//  Studio Completion
// ═══════════════════════════════════════════════════════════════════════

function ScStudioCompletionBar() {
  const sorted = [...MOCK_STUDENTS].sort((a, b) => b.studioCompletion - a.studioCompletion);
  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
        Studio Completion
      </p>
      <div className="sc-completion-overall">
        <span className="sc-completion-big-label">{avgCompletion}%</span>
        <div className="sc-completion-track">
          <div className="sc-completion-fill" style={{ width: `${avgCompletion}%` }} />
        </div>
      </div>
      <div className="sc-completion-list">
        {sorted.map(st => (
          <div key={st.id} className="sc-completion-row">
            <span className="sc-completion-name">{st.name}</span>
            <div className="sc-completion-bar-track">
              <div className="sc-completion-bar-fill" style={{ width: `${st.studioCompletion}%`, background: st.studioCompletion < 40 ? '#ef4444' : '#6366f1' }} />
            </div>
            <span className="sc-completion-pct" style={{ color: st.studioCompletion < 40 ? '#ef4444' : '#6366f1' }}>{st.studioCompletion}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Badge Leaderboard
// ═══════════════════════════════════════════════════════════════════════

function ScBadgeLeaderboard() {
  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
        Badge Leaderboard
      </p>
      <div className="sc-top-list">
        {badgeLeaderboard.map((st, i) => {
          const topColor = DOMAIN_META[st.topDomain].color;
          const rankColors = ['#f59e0b', '#9ca3af', '#cd7f32', '#6b7280', '#6b7280'];
          return (
            <div key={st.id} className="sc-top-row">
              <span className="sc-top-rank" style={{ color: rankColors[i] }}>#{i + 1}</span>
              <div className="sc-top-avatar" style={{ background: `${topColor}18`, color: topColor }}>{studentInitials(st.name)}</div>
              <div className="sc-top-info">
                <p className="sc-top-name">{st.name}</p>
                <span className="sc-top-meta">G{st.gradeLevel} · {st.badges} badges</span>
              </div>
              <span className="sc-top-score">{st.badges}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Activity Feed
// ═══════════════════════════════════════════════════════════════════════

function ScActivityFeed() {
  const events = RECENT_SCHOOL_ACTIVITY.slice(0, 8);
  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
        Recent Activity
      </p>
      <div className="sc-feed-list">
        {events.map((ev, i) => (
          <div key={ev.id} className="sc-feed-item">
            <div className="sc-feed-rail">
              <span className="sc-feed-dot" style={{ background: EVENT_COLORS[ev.type] ?? '#6366f1' }} />
              {i < events.length - 1 && <span className="sc-feed-connector" />}
            </div>
            <div className="sc-feed-content">
              <span className="sc-feed-student">{ev.studentName}</span>
              <p className="sc-feed-desc">{ev.description}</p>
              <span className="sc-feed-date">{daysAgo(ev.date)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Counselor Workload
// ═══════════════════════════════════════════════════════════════════════

function ScCounselorWorkload() {
  return (
    <div className="sc-card">
      <p className="sc-card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg>
        Counselor Workload
      </p>
      <div className="sc-workload-grid">
        {SCHOOL_COUNSELORS.map(c => {
          const initials = c.name.split(' ').map(w => w[0]).join('').slice(0, 2);
          const isWarn = c.pendingActions >= 5;
          return (
            <div key={c.id} className="sc-workload-card">
              <div className="sc-workload-avatar">{initials}</div>
              <div className="sc-workload-info">
                <p className="sc-workload-name">{c.name}</p>
                <div className="sc-workload-stats">
                  <span className="sc-workload-stat">{c.assignedStudents} students</span>
                  <span className="sc-workload-stat">·</span>
                  <span className="sc-workload-stat">{c.pendingActions} pending</span>
                </div>
              </div>
              <span className={`sc-workload-pending ${isWarn ? 'sc-workload-pending--warn' : ''}`} style={{ color: isWarn ? '#f59e0b' : '#6366f1' }}>
                {c.pendingActions}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  Page
// ═══════════════════════════════════════════════════════════════════════

export default function SchoolEngagement() {
  return (
    <SchoolShell>
      <div className="sc-section-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" /></svg>
        <div>
          <p className="sc-section-title" style={{ margin: 0 }}>Engagement & Activity</p>
          <p className="sc-section-subtitle">Studio progress, badge achievements, and counselor capacity</p>
        </div>
      </div>

      <div className="sc-two-col">
        <ScStudioCompletionBar />
        <ScBadgeLeaderboard />
      </div>
      <div className="sc-two-col">
        <ScActivityFeed />
        <ScCounselorWorkload />
      </div>
    </SchoolShell>
  );
}

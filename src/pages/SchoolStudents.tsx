import { useState } from 'react';
import { MOCK_STUDENTS } from '../data/schoolData';
import SchoolShell from '../components/SchoolShell';
import { ScStudentCard } from '../components/schoolComponents';

type GradeFilter = 'All' | 'G11' | 'G12';

export default function SchoolStudents() {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('All');

  const filtered = MOCK_STUDENTS.filter(st => {
    if (search && !st.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (gradeFilter === 'G11' && st.gradeLevel !== 11) return false;
    if (gradeFilter === 'G12' && st.gradeLevel !== 12) return false;
    return true;
  });

  return (
    <SchoolShell>
      <div className="sc-roster-section">
        <div className="sc-roster-header">
          <p className="sc-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            Student Roster
            <span className="sc-section-count">{filtered.length}</span>
          </p>
          <div className="sc-roster-controls">
            <div className="sc-search-wrap">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <input
                className="sc-search-input"
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="sc-grade-filters">
              {(['All', 'G11', 'G12'] as GradeFilter[]).map(g => (
                <button key={g} className={`sc-grade-chip ${gradeFilter === g ? 'sc-grade-chip--active' : ''}`} onClick={() => setGradeFilter(g)}>{g}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="sc-roster-grid">
          {filtered.map(st => <ScStudentCard key={st.id} student={st} />)}
          {filtered.length === 0 && (
            <div className="sc-empty">
              <p className="sc-empty-text">No students match your search.</p>
            </div>
          )}
        </div>
      </div>
    </SchoolShell>
  );
}

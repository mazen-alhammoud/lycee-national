/* ══════════════════════════════════════════════════════════════════
   School Data — Mock roster & metadata for the School Admin view
   ══════════════════════════════════════════════════════════════════ */

import type { DomainCode } from './growthFramework';

// ─── Types ──────────────────────────────────────────────────────

export interface SchoolStudent {
  id: string;
  name: string;
  gradeLevel: 11 | 12;
  domains: Record<DomainCode, number>;
  overallIndex: number;
  topDomain: DomainCode;
  badges: number;
  activeStudios: number;
  trend: 'rising' | 'stable' | 'declining';
  yearlyAvg: { year: string; index: number }[];
  // Engagement
  studioCompletion: number;
  lastActive: string;
  recentMilestone: string;
  // University readiness
  topMajorFits: { name: string; fit: number }[];
  universityReadiness: number;
  universityMatchType: 'reach' | 'match' | 'safety';
  // Counselor
  counselorId: string;
}

export interface SchoolMeta {
  name: string;
  location: string;
  counselors: number;
}

export interface SchoolCounselor {
  id: string;
  name: string;
  pendingActions: number;
  assignedStudents: number;
}

export interface RecentActivityEvent {
  id: string;
  studentId: string;
  studentName: string;
  type: 'badge' | 'milestone' | 'submission' | 'studio-start';
  description: string;
  date: string;
}

// ─── School Metadata ────────────────────────────────────────────

export const SCHOOL_META: SchoolMeta = {
  name: 'Lycée National',
  location: 'Beirut, Lebanon',
  counselors: 3,
};

// ─── Counselors ─────────────────────────────────────────────────

export const SCHOOL_COUNSELORS: SchoolCounselor[] = [
  { id: 'coun-001', name: 'Dr. Nadia Khoury', pendingActions: 5, assignedStudents: 4 },
  { id: 'coun-002', name: 'Mr. Rami Haddad', pendingActions: 3, assignedStudents: 4 },
  { id: 'coun-003', name: 'Ms. Lara Mansour', pendingActions: 4, assignedStudents: 4 },
];

// ─── Recent Activity ────────────────────────────────────────────

export const RECENT_SCHOOL_ACTIVITY: RecentActivityEvent[] = [
  { id: 'ev-01', studentId: 'stu-008', studentName: 'Yasmine Harb', type: 'badge', description: 'Earned Systems Thinker badge', date: '2026-03-01' },
  { id: 'ev-02', studentId: 'stu-001', studentName: 'Mazen Al Hammoud', type: 'submission', description: 'Submitted Wearable Prototype v2 report', date: '2026-02-28' },
  { id: 'ev-03', studentId: 'stu-004', studentName: 'Lara Mansour', type: 'milestone', description: 'Completed ENG 603 Week 7 module', date: '2026-02-28' },
  { id: 'ev-04', studentId: 'stu-010', studentName: 'Sara El Amine', type: 'badge', description: 'Earned Peer Reviewer badge', date: '2026-02-27' },
  { id: 'ev-05', studentId: 'stu-005', studentName: 'Karim Saab', type: 'studio-start', description: 'Enrolled in AI & Ethics Studio', date: '2026-02-26' },
  { id: 'ev-06', studentId: 'stu-003', studentName: 'Rami Haddad', type: 'submission', description: 'Submitted community project proposal', date: '2026-02-26' },
  { id: 'ev-07', studentId: 'stu-002', studentName: 'Nour Khoury', type: 'milestone', description: 'Reached Level B in CRE/DES domain', date: '2026-02-25' },
  { id: 'ev-08', studentId: 'stu-007', studentName: 'Omar Fares', type: 'badge', description: 'Earned Algorithm Explorer badge', date: '2026-02-24' },
  { id: 'ev-09', studentId: 'stu-012', studentName: 'Dina Nassar', type: 'submission', description: 'Submitted identity reflection journal', date: '2026-02-23' },
  { id: 'ev-10', studentId: 'stu-011', studentName: 'Tony Abboud', type: 'studio-start', description: 'Enrolled in Robotics Fundamentals', date: '2026-02-20' },
];

// ─── Helper ─────────────────────────────────────────────────────

function topDomainCalc(d: Record<DomainCode, number>): DomainCode {
  return (Object.entries(d) as [DomainCode, number][]).sort((a, b) => b[1] - a[1])[0][0];
}

function avgCalc(d: Record<DomainCode, number>): number {
  const vals = Object.values(d);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

interface StudentInput {
  id: string;
  name: string;
  grade: 11 | 12;
  domains: Record<DomainCode, number>;
  badges: number;
  studios: number;
  trend: SchoolStudent['trend'];
  yearlyAvg: { year: string; index: number }[];
  studioCompletion: number;
  lastActive: string;
  recentMilestone: string;
  topMajorFits: { name: string; fit: number }[];
  universityReadiness: number;
  universityMatchType: 'reach' | 'match' | 'safety';
  counselorId: string;
}

function makeStudent(s: StudentInput): SchoolStudent {
  return {
    id: s.id,
    name: s.name,
    gradeLevel: s.grade,
    domains: s.domains,
    overallIndex: avgCalc(s.domains),
    topDomain: topDomainCalc(s.domains),
    badges: s.badges,
    activeStudios: s.studios,
    trend: s.trend,
    yearlyAvg: s.yearlyAvg,
    studioCompletion: s.studioCompletion,
    lastActive: s.lastActive,
    recentMilestone: s.recentMilestone,
    topMajorFits: s.topMajorFits,
    universityReadiness: s.universityReadiness,
    universityMatchType: s.universityMatchType,
    counselorId: s.counselorId,
  };
}

// ─── Mock Students (12 Lebanese students) ───────────────────────

export const MOCK_STUDENTS: SchoolStudent[] = [
  makeStudent({
    id: 'stu-001', name: 'Mazen Al Hammoud', grade: 12,
    domains: { CRE: 71, SYS: 84, SOC: 78, WELL: 62, ID: 75, AI: 48 },
    badges: 8, studios: 4, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 32 }, { year: 'G10 T2', index: 38 }, { year: 'G10 T3', index: 44 }, { year: 'G11 T1', index: 52 }, { year: 'G11 T2', index: 58 }, { year: 'G11 T3', index: 64 }, { year: 'G12 T1', index: 68 }, { year: 'G12 T2', index: 70 }],
    studioCompletion: 72, lastActive: '2026-02-28', recentMilestone: 'Submitted Wearable Prototype v2',
    topMajorFits: [{ name: 'Biomedical Engineering', fit: 92 }, { name: 'Electrical Engineering', fit: 87 }, { name: 'Computer Science', fit: 79 }],
    universityReadiness: 78, universityMatchType: 'match', counselorId: 'coun-001',
  }),
  makeStudent({
    id: 'stu-002', name: 'Nour Khoury', grade: 12,
    domains: { CRE: 88, SYS: 62, SOC: 70, WELL: 58, ID: 82, AI: 44 },
    badges: 6, studios: 3, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 30 }, { year: 'G10 T2', index: 36 }, { year: 'G10 T3', index: 43 }, { year: 'G11 T1', index: 50 }, { year: 'G11 T2', index: 56 }, { year: 'G11 T3', index: 62 }, { year: 'G12 T1', index: 66 }, { year: 'G12 T2', index: 67 }],
    studioCompletion: 65, lastActive: '2026-02-27', recentMilestone: 'Reached Level B in CRE/DES',
    topMajorFits: [{ name: 'Graphic Design', fit: 88 }, { name: 'Architecture', fit: 74 }, { name: 'Industrial Design', fit: 68 }],
    universityReadiness: 72, universityMatchType: 'match', counselorId: 'coun-001',
  }),
  makeStudent({
    id: 'stu-003', name: 'Rami Haddad', grade: 11,
    domains: { CRE: 55, SYS: 68, SOC: 86, WELL: 72, ID: 64, AI: 52 },
    badges: 5, studios: 4, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 28 }, { year: 'G10 T2', index: 35 }, { year: 'G10 T3', index: 42 }, { year: 'G11 T1', index: 52 }, { year: 'G11 T2', index: 60 }, { year: 'G11 T3', index: 66 }],
    studioCompletion: 58, lastActive: '2026-02-26', recentMilestone: 'Submitted community project proposal',
    topMajorFits: [{ name: 'Social Work', fit: 82 }, { name: 'Public Health', fit: 70 }, { name: 'Psychology', fit: 65 }],
    universityReadiness: 65, universityMatchType: 'safety', counselorId: 'coun-002',
  }),
  makeStudent({
    id: 'stu-004', name: 'Lara Mansour', grade: 12,
    domains: { CRE: 74, SYS: 70, SOC: 72, WELL: 66, ID: 90, AI: 56 },
    badges: 7, studios: 3, trend: 'stable',
    yearlyAvg: [{ year: 'G10 T1', index: 34 }, { year: 'G10 T2', index: 40 }, { year: 'G10 T3', index: 47 }, { year: 'G11 T1', index: 54 }, { year: 'G11 T2', index: 60 }, { year: 'G11 T3', index: 66 }, { year: 'G12 T1', index: 70 }, { year: 'G12 T2', index: 71 }],
    studioCompletion: 80, lastActive: '2026-03-01', recentMilestone: 'Completed ENG 603 Week 7',
    topMajorFits: [{ name: 'Psychology', fit: 90 }, { name: 'Education', fit: 76 }, { name: 'Social Work', fit: 68 }],
    universityReadiness: 82, universityMatchType: 'match', counselorId: 'coun-001',
  }),
  makeStudent({
    id: 'stu-005', name: 'Karim Saab', grade: 11,
    domains: { CRE: 60, SYS: 80, SOC: 65, WELL: 70, ID: 58, AI: 74 },
    badges: 4, studios: 5, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 25 }, { year: 'G10 T2', index: 32 }, { year: 'G10 T3', index: 40 }, { year: 'G11 T1', index: 50 }, { year: 'G11 T2', index: 58 }, { year: 'G11 T3', index: 68 }],
    studioCompletion: 70, lastActive: '2026-02-25', recentMilestone: 'Enrolled in AI & Ethics Studio',
    topMajorFits: [{ name: 'Computer Science', fit: 84 }, { name: 'Data Science', fit: 78 }, { name: 'Electrical Engineering', fit: 72 }],
    universityReadiness: 74, universityMatchType: 'match', counselorId: 'coun-002',
  }),
  makeStudent({
    id: 'stu-006', name: 'Maya Rizk', grade: 12,
    domains: { CRE: 64, SYS: 58, SOC: 68, WELL: 88, ID: 72, AI: 42 },
    badges: 5, studios: 3, trend: 'stable',
    yearlyAvg: [{ year: 'G10 T1', index: 30 }, { year: 'G10 T2', index: 36 }, { year: 'G10 T3', index: 42 }, { year: 'G11 T1', index: 50 }, { year: 'G11 T2', index: 56 }, { year: 'G11 T3', index: 62 }, { year: 'G12 T1', index: 64 }, { year: 'G12 T2', index: 65 }],
    studioCompletion: 55, lastActive: '2026-02-20', recentMilestone: 'Completed wellness reflection module',
    topMajorFits: [{ name: 'Nursing', fit: 85 }, { name: 'Public Health', fit: 72 }, { name: 'Nutrition', fit: 64 }],
    universityReadiness: 60, universityMatchType: 'safety', counselorId: 'coun-002',
  }),
  makeStudent({
    id: 'stu-007', name: 'Omar Fares', grade: 11,
    domains: { CRE: 52, SYS: 72, SOC: 58, WELL: 54, ID: 50, AI: 82 },
    badges: 3, studios: 4, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 22 }, { year: 'G10 T2', index: 28 }, { year: 'G10 T3', index: 36 }, { year: 'G11 T1', index: 45 }, { year: 'G11 T2', index: 54 }, { year: 'G11 T3', index: 61 }],
    studioCompletion: 45, lastActive: '2026-02-18', recentMilestone: 'Earned Algorithm Explorer badge',
    topMajorFits: [{ name: 'Computer Science', fit: 86 }, { name: 'Cybersecurity', fit: 72 }, { name: 'Data Science', fit: 66 }],
    universityReadiness: 52, universityMatchType: 'reach', counselorId: 'coun-003',
  }),
  makeStudent({
    id: 'stu-008', name: 'Yasmine Harb', grade: 12,
    domains: { CRE: 76, SYS: 74, SOC: 78, WELL: 72, ID: 76, AI: 70 },
    badges: 10, studios: 4, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 36 }, { year: 'G10 T2', index: 42 }, { year: 'G10 T3', index: 49 }, { year: 'G11 T1', index: 56 }, { year: 'G11 T2', index: 62 }, { year: 'G11 T3', index: 68 }, { year: 'G12 T1', index: 72 }, { year: 'G12 T2', index: 74 }],
    studioCompletion: 85, lastActive: '2026-03-01', recentMilestone: 'Earned Systems Thinker badge',
    topMajorFits: [{ name: 'Biomedical Engineering', fit: 88 }, { name: 'Computer Science', fit: 82 }, { name: 'Psychology', fit: 70 }],
    universityReadiness: 86, universityMatchType: 'match', counselorId: 'coun-001',
  }),
  makeStudent({
    id: 'stu-009', name: 'Jad Daher', grade: 11,
    domains: { CRE: 84, SYS: 56, SOC: 62, WELL: 48, ID: 68, AI: 46 },
    badges: 4, studios: 3, trend: 'stable',
    yearlyAvg: [{ year: 'G10 T1', index: 26 }, { year: 'G10 T2', index: 32 }, { year: 'G10 T3', index: 38 }, { year: 'G11 T1', index: 46 }, { year: 'G11 T2', index: 52 }, { year: 'G11 T3', index: 61 }],
    studioCompletion: 40, lastActive: '2026-02-15', recentMilestone: 'Completed design sprint module',
    topMajorFits: [{ name: 'Architecture', fit: 82 }, { name: 'Graphic Design', fit: 76 }, { name: 'Industrial Design', fit: 68 }],
    universityReadiness: 48, universityMatchType: 'reach', counselorId: 'coun-003',
  }),
  makeStudent({
    id: 'stu-010', name: 'Sara El Amine', grade: 12,
    domains: { CRE: 68, SYS: 66, SOC: 90, WELL: 74, ID: 78, AI: 54 },
    badges: 7, studios: 3, trend: 'rising',
    yearlyAvg: [{ year: 'G10 T1', index: 32 }, { year: 'G10 T2', index: 38 }, { year: 'G10 T3', index: 46 }, { year: 'G11 T1', index: 54 }, { year: 'G11 T2', index: 62 }, { year: 'G11 T3', index: 68 }, { year: 'G12 T1', index: 72 }, { year: 'G12 T2', index: 72 }],
    studioCompletion: 75, lastActive: '2026-02-28', recentMilestone: 'Earned Peer Reviewer badge',
    topMajorFits: [{ name: 'Business Administration', fit: 84 }, { name: 'Marketing', fit: 78 }, { name: 'Public Relations', fit: 70 }],
    universityReadiness: 76, universityMatchType: 'match', counselorId: 'coun-002',
  }),
  makeStudent({
    id: 'stu-011', name: 'Tony Abboud', grade: 11,
    domains: { CRE: 48, SYS: 72, SOC: 56, WELL: 60, ID: 52, AI: 58 },
    badges: 3, studios: 4, trend: 'declining',
    yearlyAvg: [{ year: 'G10 T1', index: 28 }, { year: 'G10 T2', index: 34 }, { year: 'G10 T3', index: 42 }, { year: 'G11 T1', index: 50 }, { year: 'G11 T2', index: 52 }, { year: 'G11 T3', index: 49 }],
    studioCompletion: 35, lastActive: '2026-02-10', recentMilestone: 'Enrolled in Robotics Fundamentals',
    topMajorFits: [{ name: 'Mechanical Engineering', fit: 62 }, { name: 'Computer Science', fit: 56 }],
    universityReadiness: 42, universityMatchType: 'safety', counselorId: 'coun-003',
  }),
  makeStudent({
    id: 'stu-012', name: 'Dina Nassar', grade: 12,
    domains: { CRE: 72, SYS: 60, SOC: 74, WELL: 68, ID: 86, AI: 50 },
    badges: 6, studios: 3, trend: 'stable',
    yearlyAvg: [{ year: 'G10 T1', index: 30 }, { year: 'G10 T2', index: 36 }, { year: 'G10 T3', index: 44 }, { year: 'G11 T1', index: 52 }, { year: 'G11 T2', index: 58 }, { year: 'G11 T3', index: 64 }, { year: 'G12 T1', index: 67 }, { year: 'G12 T2', index: 68 }],
    studioCompletion: 68, lastActive: '2026-02-26', recentMilestone: 'Submitted identity reflection journal',
    topMajorFits: [{ name: 'Psychology', fit: 86 }, { name: 'Education', fit: 74 }, { name: 'Social Work', fit: 66 }],
    universityReadiness: 70, universityMatchType: 'safety', counselorId: 'coun-003',
  }),
];

// ─── Aggregate Utilities ────────────────────────────────────────

export function computeSchoolDomainAvg(students: SchoolStudent[]): Record<DomainCode, number> {
  const codes: DomainCode[] = ['CRE', 'SYS', 'SOC', 'WELL', 'ID', 'AI'];
  const result = {} as Record<DomainCode, number>;
  for (const code of codes) {
    result[code] = Math.round(students.reduce((s, st) => s + st.domains[code], 0) / students.length);
  }
  return result;
}

export function computeSchoolGrowthTimeline(students: SchoolStudent[]): { year: string; index: number }[] {
  const yearMap = new Map<string, number[]>();
  for (const st of students) {
    for (const pt of st.yearlyAvg) {
      if (!yearMap.has(pt.year)) yearMap.set(pt.year, []);
      yearMap.get(pt.year)!.push(pt.index);
    }
  }
  return Array.from(yearMap.entries())
    .map(([year, vals]) => ({ year, index: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) }));
}

export function computeAtRiskStudents(students: SchoolStudent[]): SchoolStudent[] {
  return students.filter(st => st.trend === 'declining' || st.overallIndex < 55);
}

export function computeCohortComparison(students: SchoolStudent[]): { g11: Record<DomainCode, number>; g12: Record<DomainCode, number> } {
  const g11 = students.filter(st => st.gradeLevel === 11);
  const g12 = students.filter(st => st.gradeLevel === 12);
  return {
    g11: computeSchoolDomainAvg(g11),
    g12: computeSchoolDomainAvg(g12),
  };
}

export function computeGradeDistribution(students: SchoolStudent[]): { high: number; moderate: number; developing: number } {
  let high = 0, moderate = 0, developing = 0;
  for (const st of students) {
    if (st.overallIndex >= 75) high++;
    else if (st.overallIndex >= 55) moderate++;
    else developing++;
  }
  return { high, moderate, developing };
}

export function computeAvgStudioCompletion(students: SchoolStudent[]): number {
  return Math.round(students.reduce((s, st) => s + st.studioCompletion, 0) / students.length);
}

export function computeMajorFitDistribution(students: SchoolStudent[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const st of students) {
    if (st.topMajorFits.length > 0) {
      const topName = st.topMajorFits[0].name;
      counts.set(topName, (counts.get(topName) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function computeUniversityMatchDistribution(students: SchoolStudent[]): { reach: number; match: number; safety: number } {
  let reach = 0, match = 0, safety = 0;
  for (const st of students) {
    if (st.universityMatchType === 'reach') reach++;
    else if (st.universityMatchType === 'match') match++;
    else safety++;
  }
  return { reach, match, safety };
}

export function computeAvgReadiness(students: SchoolStudent[]): number {
  return Math.round(students.reduce((s, st) => s + st.universityReadiness, 0) / students.length);
}

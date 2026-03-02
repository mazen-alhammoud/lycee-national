/* ──────────────────────────────────────────────────────────────────────
   Mock Growth Data — Aligned with Insights & Portfolio data
   Grade 12 student, ENG 603 context, Lebanese setting
   ────────────────────────────────────────────────────────────────────── */

import type { StudentGrowthProfile } from './growthFramework';

export const MOCK_STUDENT_PROFILE: StudentGrowthProfile = {
  studentId: 'stu-001',
  studentName: 'Mazen Al Hammoud',
  gradeLevel: 12,

  // ─── Tier 2: Domain Indices ────────────────────────────────────────
  domainIndices: [
    {
      domainCode: 'CRE',
      currentIndex: 71,
      previousIndex: 63,
      evidenceSufficiency: true,
      skills: [
        { skillId: 'G1', currentLevel: 'B', stabilizedScore: 73, evidenceCount: 8, evidenceStrength: 0.82, recentTrend: 'rising' },
        { skillId: 'G2', currentLevel: 'B', stabilizedScore: 68, evidenceCount: 7, evidenceStrength: 0.76, recentTrend: 'stable' },
        { skillId: 'G3', currentLevel: 'B', stabilizedScore: 74, evidenceCount: 6, evidenceStrength: 0.74, recentTrend: 'rising' },
        { skillId: 'G4', currentLevel: 'A', stabilizedScore: 60, evidenceCount: 5, evidenceStrength: 0.65, recentTrend: 'rising' },
        { skillId: 'G5', currentLevel: 'B', stabilizedScore: 80, evidenceCount: 10, evidenceStrength: 0.90, recentTrend: 'rising' },
        { skillId: 'G6', currentLevel: 'A', stabilizedScore: 62, evidenceCount: 5, evidenceStrength: 0.62, recentTrend: 'rising' },
      ],
      yearlyProgression: [
        { year: 'G10 T1', index: 35 },
        { year: 'G10 T2', index: 40 },
        { year: 'G10 T3', index: 46 },
        { year: 'G11 T1', index: 52 },
        { year: 'G11 T2', index: 57 },
        { year: 'G11 T3', index: 63 },
        { year: 'G12 T1', index: 67 },
        { year: 'G12 T2', index: 71 },
      ],
    },
    {
      domainCode: 'SYS',
      currentIndex: 84,
      previousIndex: 72,
      evidenceSufficiency: true,
      skills: [
        { skillId: 'C1', currentLevel: 'B', stabilizedScore: 82, evidenceCount: 9, evidenceStrength: 0.88, recentTrend: 'stable' },
        { skillId: 'C2', currentLevel: 'C', stabilizedScore: 90, evidenceCount: 10, evidenceStrength: 0.94, recentTrend: 'rising' },
        { skillId: 'C3', currentLevel: 'B', stabilizedScore: 80, evidenceCount: 8, evidenceStrength: 0.85, recentTrend: 'rising' },
        { skillId: 'C4', currentLevel: 'B', stabilizedScore: 78, evidenceCount: 7, evidenceStrength: 0.80, recentTrend: 'stable' },
        { skillId: 'C5', currentLevel: 'B', stabilizedScore: 86, evidenceCount: 10, evidenceStrength: 0.92, recentTrend: 'rising' },
        { skillId: 'C6', currentLevel: 'B', stabilizedScore: 76, evidenceCount: 6, evidenceStrength: 0.72, recentTrend: 'rising' },
      ],
      yearlyProgression: [
        { year: 'G10 T1', index: 30 },
        { year: 'G10 T2', index: 38 },
        { year: 'G10 T3', index: 45 },
        { year: 'G11 T1', index: 54 },
        { year: 'G11 T2', index: 62 },
        { year: 'G11 T3', index: 72 },
        { year: 'G12 T1', index: 78 },
        { year: 'G12 T2', index: 84 },
      ],
    },
    {
      domainCode: 'SOC',
      currentIndex: 78,
      previousIndex: 68,
      evidenceSufficiency: true,
      skills: [
        { skillId: 'S1', currentLevel: 'C', stabilizedScore: 86, evidenceCount: 10, evidenceStrength: 0.92, recentTrend: 'stable' },
        { skillId: 'S2', currentLevel: 'B', stabilizedScore: 76, evidenceCount: 8, evidenceStrength: 0.84, recentTrend: 'rising' },
        { skillId: 'S3', currentLevel: 'B', stabilizedScore: 74, evidenceCount: 7, evidenceStrength: 0.78, recentTrend: 'stable' },
        { skillId: 'S4', currentLevel: 'B', stabilizedScore: 78, evidenceCount: 8, evidenceStrength: 0.82, recentTrend: 'rising' },
        { skillId: 'S5', currentLevel: 'B', stabilizedScore: 75, evidenceCount: 6, evidenceStrength: 0.72, recentTrend: 'stable' },
        { skillId: 'S6', currentLevel: 'B', stabilizedScore: 80, evidenceCount: 9, evidenceStrength: 0.88, recentTrend: 'rising' },
      ],
      yearlyProgression: [
        { year: 'G10 T1', index: 40 },
        { year: 'G10 T2', index: 46 },
        { year: 'G10 T3', index: 52 },
        { year: 'G11 T1', index: 58 },
        { year: 'G11 T2', index: 63 },
        { year: 'G11 T3', index: 68 },
        { year: 'G12 T1', index: 74 },
        { year: 'G12 T2', index: 78 },
      ],
    },
    {
      domainCode: 'WELL',
      currentIndex: 62,
      previousIndex: 54,
      evidenceSufficiency: true,
      skills: [
        { skillId: 'W1', currentLevel: 'B', stabilizedScore: 70, evidenceCount: 7, evidenceStrength: 0.76, recentTrend: 'rising' },
        { skillId: 'W2', currentLevel: 'A', stabilizedScore: 56, evidenceCount: 5, evidenceStrength: 0.60, recentTrend: 'stable' },
        { skillId: 'W3', currentLevel: 'A', stabilizedScore: 52, evidenceCount: 4, evidenceStrength: 0.52, recentTrend: 'stable' },
        { skillId: 'W4', currentLevel: 'B', stabilizedScore: 66, evidenceCount: 6, evidenceStrength: 0.70, recentTrend: 'stable' },
        { skillId: 'W5', currentLevel: 'B', stabilizedScore: 72, evidenceCount: 7, evidenceStrength: 0.78, recentTrend: 'rising' },
        { skillId: 'W6', currentLevel: 'A', stabilizedScore: 54, evidenceCount: 3, evidenceStrength: 0.46, recentTrend: 'stable' },
      ],
      yearlyProgression: [
        { year: 'G10 T1', index: 22 },
        { year: 'G10 T2', index: 28 },
        { year: 'G10 T3', index: 35 },
        { year: 'G11 T1', index: 42 },
        { year: 'G11 T2', index: 48 },
        { year: 'G11 T3', index: 54 },
        { year: 'G12 T1', index: 58 },
        { year: 'G12 T2', index: 62 },
      ],
    },
    {
      domainCode: 'ID',
      currentIndex: 75,
      previousIndex: 65,
      evidenceSufficiency: true,
      skills: [
        { skillId: 'I1', currentLevel: 'B', stabilizedScore: 78, evidenceCount: 7, evidenceStrength: 0.82, recentTrend: 'stable' },
        { skillId: 'I2', currentLevel: 'B', stabilizedScore: 73, evidenceCount: 6, evidenceStrength: 0.76, recentTrend: 'rising' },
        { skillId: 'I3', currentLevel: 'C', stabilizedScore: 84, evidenceCount: 9, evidenceStrength: 0.90, recentTrend: 'rising' },
        { skillId: 'I4', currentLevel: 'B', stabilizedScore: 76, evidenceCount: 7, evidenceStrength: 0.80, recentTrend: 'stable' },
        { skillId: 'I5', currentLevel: 'B', stabilizedScore: 72, evidenceCount: 5, evidenceStrength: 0.68, recentTrend: 'rising' },
        { skillId: 'I6', currentLevel: 'B', stabilizedScore: 68, evidenceCount: 5, evidenceStrength: 0.64, recentTrend: 'rising' },
      ],
      yearlyProgression: [
        { year: 'G10 T1', index: 30 },
        { year: 'G10 T2', index: 36 },
        { year: 'G10 T3', index: 44 },
        { year: 'G11 T1', index: 52 },
        { year: 'G11 T2', index: 58 },
        { year: 'G11 T3', index: 65 },
        { year: 'G12 T1', index: 71 },
        { year: 'G12 T2', index: 75 },
      ],
    },
    {
      domainCode: 'AI',
      currentIndex: 48,
      previousIndex: 42,
      evidenceSufficiency: false,
      skills: [
        { skillId: 'A1', currentLevel: 'A', stabilizedScore: 52, evidenceCount: 3, evidenceStrength: 0.45, recentTrend: 'stable' },
        { skillId: 'A2', currentLevel: 'A', stabilizedScore: 48, evidenceCount: 2, evidenceStrength: 0.38, recentTrend: 'stable' },
        { skillId: 'A3', currentLevel: 'B', stabilizedScore: 60, evidenceCount: 4, evidenceStrength: 0.55, recentTrend: 'rising' },
        { skillId: 'A4', currentLevel: 'A', stabilizedScore: 45, evidenceCount: 2, evidenceStrength: 0.35, recentTrend: 'stable' },
        { skillId: 'A5', currentLevel: 'A', stabilizedScore: 46, evidenceCount: 3, evidenceStrength: 0.40, recentTrend: 'stable' },
        { skillId: 'A6', currentLevel: 'A', stabilizedScore: 42, evidenceCount: 2, evidenceStrength: 0.30, recentTrend: 'stable' },
      ],
      yearlyProgression: [
        { year: 'G11 T2', index: 35 },
        { year: 'G11 T3', index: 42 },
        { year: 'G12 T1', index: 45 },
        { year: 'G12 T2', index: 48 },
      ],
    },
  ],

  // ─── Tier 3: Cross-Domain Patterns ─────────────────────────────────
  crossDomainPatterns: {
    interestPerformanceAlignment: [
      { domainCode: 'CRE',  interest: 85, performance: 71 },
      { domainCode: 'SYS',  interest: 82, performance: 84 },
      { domainCode: 'SOC',  interest: 74, performance: 78 },
      { domainCode: 'WELL', interest: 55, performance: 62 },
      { domainCode: 'ID',   interest: 78, performance: 75 },
      { domainCode: 'AI',   interest: 72, performance: 48 },
    ],
    transferability: [
      { skillId: 'C2', crossContextConsistency: 0.94, contextsObserved: 7 },
      { skillId: 'C5', crossContextConsistency: 0.90, contextsObserved: 6 },
      { skillId: 'S1', crossContextConsistency: 0.92, contextsObserved: 6 },
      { skillId: 'G5', crossContextConsistency: 0.88, contextsObserved: 5 },
      { skillId: 'I3', crossContextConsistency: 0.86, contextsObserved: 5 },
      { skillId: 'A3', crossContextConsistency: 0.58, contextsObserved: 2 },
    ],
    identityBehaviorCoherence: 0.76,
    growthVelocity: [
      { domainCode: 'CRE',  velocity: 8 },
      { domainCode: 'SYS',  velocity: 12 },
      { domainCode: 'SOC',  velocity: 10 },
      { domainCode: 'WELL', velocity: 8 },
      { domainCode: 'ID',   velocity: 10 },
      { domainCode: 'AI',   velocity: 6 },
    ],
    stability: [
      { domainCode: 'CRE',  stability: 0.76 },
      { domainCode: 'SYS',  stability: 0.88 },
      { domainCode: 'SOC',  stability: 0.85 },
      { domainCode: 'WELL', stability: 0.62 },
      { domainCode: 'ID',   stability: 0.78 },
      { domainCode: 'AI',   stability: 0.42 },
    ],
  },

  // ─── Tier 4: Synthesis ─────────────────────────────────────────────
  synthesis: {
    capabilitySignature: { CRE: 71, SYS: 84, SOC: 78, WELL: 62, ID: 75, AI: 48 },
    adaptiveDecisionMaking: 74,
    identityCoherenceIndex: 76,
    learningAutonomyIndicator: 72,
  },
};

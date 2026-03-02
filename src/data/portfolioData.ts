/* ══════════════════════════════════════════════════════════════════
   Portfolio — Mock Data
   ══════════════════════════════════════════════════════════════════ */

/* ── Types ── */

export interface Project {
  id: string;
  title: string;
  studio: string;
  studioCode: string;
  week: number;
  date: string;
  description: string;
  tags: string[];
  status: 'submitted' | 'in-progress' | 'draft';
  color: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: 'prototype' | 'signal' | 'peer' | 'lab' | 'quiz' | 'systems' | 'design' | 'presentation';
  earnedDate: string;
  domain: string;
  color: string;
}

export type TimelineEventType = 'submission' | 'quiz' | 'peer-review' | 'milestone' | 'badge' | 'presentation';

export interface TimelineEvent {
  id: string;
  date: string;
  type: TimelineEventType;
  title: string;
  description: string;
  studio?: string;
  week?: number;
}

/* ── Projects ── */

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Wearable Prototype v1',
    studio: 'Build a Wearable That Understands the Human Body',
    studioCode: 'ENG 603',
    week: 5,
    date: '2026-02-10',
    description: 'First working prototype of a wrist-mounted PPG sensor with real-time heart rate monitoring. Built with Arduino Nano, pulse sensor, and 3D-printed enclosure.',
    tags: ['Hardware', 'Prototyping', 'PPG Sensor', 'Arduino'],
    status: 'submitted',
    color: '#6366f1',
  },
  {
    id: 'p2',
    title: 'Signal Processing Dashboard',
    studio: 'Build a Wearable That Understands the Human Body',
    studioCode: 'ENG 603',
    week: 6,
    date: '2026-02-17',
    description: 'Real-time dashboard built in Python that visualizes filtered heart rate data, applies low-pass filtering, and displays threshold-based alerts for anomalous readings.',
    tags: ['Data Visualization', 'Signal Processing', 'Python', 'Health Metrics'],
    status: 'submitted',
    color: '#6366f1',
  },
  {
    id: 'p3',
    title: 'Wearable Prototype v2',
    studio: 'Build a Wearable That Understands the Human Body',
    studioCode: 'ENG 603',
    week: 8,
    date: '2026-03-02',
    description: 'Refined prototype with improved sensor contact, flexible PCB, sweat-resistant enclosure, and BLE connectivity. Validated against reference device with <5% mean error at rest.',
    tags: ['Hardware', 'BLE', 'Validation', 'Final Prototype'],
    status: 'in-progress',
    color: '#6366f1',
  },
];

/* ── Achievements ── */

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'First Prototype',
    description: 'Built and demonstrated your first working wearable prototype',
    icon: 'prototype',
    earnedDate: '2026-02-10',
    domain: 'SYS/ENG',
    color: '#6366f1',
  },
  {
    id: 'a2',
    title: 'Signal Master',
    description: 'Successfully filtered and processed raw biosignal data',
    icon: 'signal',
    earnedDate: '2026-02-03',
    domain: 'SYS/ENG',
    color: '#8b5cf6',
  },
  {
    id: 'a3',
    title: 'Peer Reviewer',
    description: 'Provided constructive feedback to 3+ peers on their prototypes',
    icon: 'peer',
    earnedDate: '2026-02-10',
    domain: 'COL/COM',
    color: '#06b6d4',
  },
  {
    id: 'a4',
    title: 'Lab Warrior',
    description: 'Completed all in-studio lab activities for 4 consecutive weeks',
    icon: 'lab',
    earnedDate: '2026-02-17',
    domain: 'SYS/ENG',
    color: '#059669',
  },
  {
    id: 'a5',
    title: 'Quiz Ace',
    description: 'Scored 90%+ on a Pre-Studio or Post-Studio quiz',
    icon: 'quiz',
    earnedDate: '2026-01-20',
    domain: 'SYS/ENG',
    color: '#f59e0b',
  },
  {
    id: 'a6',
    title: 'Systems Thinker',
    description: 'Demonstrated systems-level reasoning in signal analysis',
    icon: 'systems',
    earnedDate: '2026-02-17',
    domain: 'SYS/ENG',
    color: '#4f46e5',
  },
  {
    id: 'a7',
    title: 'Design Innovator',
    description: 'Created 3 distinct design concepts and iterated based on feedback',
    icon: 'design',
    earnedDate: '2026-02-03',
    domain: 'CRE/DES',
    color: '#ec4899',
  },
  {
    id: 'a8',
    title: 'Presentation Ready',
    description: 'Delivered a well-structured 10-minute technical presentation',
    icon: 'presentation',
    earnedDate: '2026-03-02',
    domain: 'COL/COM',
    color: '#f97316',
  },
];

/* ── Timeline ── */

export const TIMELINE: TimelineEvent[] = [
  {
    id: 't1',
    date: '2026-01-13',
    type: 'quiz',
    title: 'Pre-Studio Quiz — Week 1',
    description: 'Scored 80% on the baseline diagnostic quiz about biosignal fundamentals.',
    studio: 'ENG 603',
    week: 1,
  },
  {
    id: 't2',
    date: '2026-01-15',
    type: 'submission',
    title: 'Biosignal Observation Log',
    description: 'Submitted initial observations on heart rate, skin conductance, and EMG patterns.',
    studio: 'ENG 603',
    week: 1,
  },
  {
    id: 't3',
    date: '2026-01-20',
    type: 'badge',
    title: 'Earned: Quiz Ace',
    description: 'Scored 90% on the Week 2 Post-Studio quiz about sensors and circuits.',
    studio: 'ENG 603',
    week: 2,
  },
  {
    id: 't4',
    date: '2026-01-27',
    type: 'submission',
    title: 'Filtered Signal Report',
    description: 'Applied moving average and band-pass filters to raw PPG data. Documented trade-offs.',
    studio: 'ENG 603',
    week: 3,
  },
  {
    id: 't5',
    date: '2026-02-03',
    type: 'peer-review',
    title: 'Design Review Session',
    description: 'Reviewed 3 peers\u2019 wearable sketches and provided structured feedback on comfort and sensor placement.',
    studio: 'ENG 603',
    week: 4,
  },
  {
    id: 't6',
    date: '2026-02-03',
    type: 'badge',
    title: 'Earned: Design Innovator',
    description: 'Created 3 distinct wearable design concepts with documented rationale.',
    studio: 'ENG 603',
    week: 4,
  },
  {
    id: 't7',
    date: '2026-02-10',
    type: 'milestone',
    title: 'Prototype v1 Demo',
    description: 'Demonstrated first working wearable with real-time heart rate display to the studio cohort.',
    studio: 'ENG 603',
    week: 5,
  },
  {
    id: 't8',
    date: '2026-02-17',
    type: 'submission',
    title: 'Health Dashboard + Insights',
    description: 'Submitted real-time data dashboard with threshold alerts and annotated insights.',
    studio: 'ENG 603',
    week: 6,
  },
  {
    id: 't9',
    date: '2026-02-24',
    type: 'submission',
    title: 'Accuracy Validation Report',
    description: 'Compared device readings against a reference pulse oximeter. Mean error: 4.2% at rest, 11.8% during motion.',
    studio: 'ENG 603',
    week: 7,
  },
  {
    id: 't10',
    date: '2026-03-02',
    type: 'presentation',
    title: 'Final Presentation & Demo',
    description: 'Delivered 10-minute presentation to review panel covering design journey, testing results, and v2 improvements.',
    studio: 'ENG 603',
    week: 8,
  },
];

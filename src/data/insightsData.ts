/* ══════════════════════════════════════════
   INSIGHTS DATA — Major Fits, University Fits,
   Counselor Actions, Qualitative Notes
   ══════════════════════════════════════════ */

export interface MajorFit {
  id: string;
  name: string;
  fit: number; // 0–100
  tier: 'strong' | 'emerging';
  color: string;
  reasons: string[];
}

export interface UniversityFit {
  id: string;
  name: string;
  location: string;
  fit: number; // 0–100
  programs: string[];
  type: 'reach' | 'match' | 'safety';
  color: string;
  note?: string; // cautionary note (e.g. BME not offered)
}

export interface CounselorAction {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  domain: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface QualitativeNote {
  id: string;
  quote: string;
  author: string;
  role: string;
  date: string; // ISO
}

/* ── Major Fits ── */

export const MAJOR_FITS: MajorFit[] = [
  {
    id: 'mf-1',
    name: 'Biomedical Engineering',
    fit: 92,
    tier: 'strong',
    color: '#60a5fa', // SYS/ENG blue
    reasons: [
      'Top SYS/ENG domain index (C2 Mechanism & Causal Chain at Level C)',
      'Built functional PPG wearable prototype with <5% error at rest',
      'Strong biosignal analysis across Weeks 1–5 of ENG 603',
    ],
  },
  {
    id: 'mf-2',
    name: 'Electrical & Computer Engineering',
    fit: 87,
    tier: 'strong',
    color: '#06b6d4',
    reasons: [
      'Hands-on circuit design with Arduino Nano and pulse sensor hardware',
      'Signal processing proficiency — filtering, FFT, noise reduction (Week 3)',
      'SYS/ENG skills C3 (Variable Isolation) and C5 (Debugging) at Level B+',
    ],
  },
  {
    id: 'mf-3',
    name: 'Computer Science',
    fit: 79,
    tier: 'strong',
    color: '#a78bfa', // CRE/DES purple
    reasons: [
      'Built real-time Python dashboard for health metric visualization',
      'AI domain (A6: Human–AI Interaction) showing steady growth',
      'Algorithmic problem-solving demonstrated in signal processing module',
    ],
  },
  {
    id: 'mf-4',
    name: 'Industrial Design Engineering',
    fit: 65,
    tier: 'emerging',
    color: '#f472b6', // ID pink
    reasons: [
      'CRE/DES domain growing — earned Design Innovator badge (G5: Iterative Refinement)',
      '3D-printed enclosure design for wearable form factor',
      'Human-centered design thinking shown in Week 4 ergonomics module',
    ],
  },
  {
    id: 'mf-5',
    name: 'Health Informatics',
    fit: 58,
    tier: 'emerging',
    color: '#34d399', // SOC/LEAD green
    reasons: [
      'Interest in health data systems emerging from Week 6 dashboard project',
      'Cross-domain pattern: strong SYS/ENG + growing data literacy',
      'WELL domain awareness (W1: Somatic Signal Awareness) developing',
    ],
  },
];

/* ── University Fits ── */

export const UNIVERSITY_FITS: UniversityFit[] = [
  {
    id: 'uf-1',
    name: 'American University of Beirut',
    location: 'Beirut, Lebanon',
    fit: 94,
    programs: ['Electrical & Computer Engineering', 'Minor in Bioengineering Design'],
    type: 'match',
    color: '#00594c',
    note: 'BME is graduate-only (MS/PhD). Undergrad offers a Minor in Bioengineering Design alongside ECE.',
  },
  {
    id: 'uf-2',
    name: 'Lebanese American University',
    location: 'Byblos, Lebanon',
    fit: 91,
    programs: ['Electrical Engineering', 'Computer Engineering', 'Mechatronics'],
    type: 'safety',
    color: '#c41230',
    note: 'No BME program. Closest path: Electrical Engineering with ENPMED pre-med track for biomedical graduate studies.',
  },
  {
    id: 'uf-3',
    name: 'Holy Spirit University of Kaslik',
    location: 'Jounieh, Lebanon',
    fit: 92,
    programs: ['Biomedical Engineering', 'Electrical Engineering'],
    type: 'safety',
    color: '#8b0000',
  },
  {
    id: 'uf-4',
    name: 'Université Saint-Joseph',
    location: 'Beirut, Lebanon',
    fit: 88,
    programs: ['Electrical Engineering', 'Bioengineering (limited)'],
    type: 'safety',
    color: '#1a3c6e',
    note: 'Bioengineering offerings are limited. Strongest path is Electrical Engineering with biomedical electives.',
  },
  {
    id: 'uf-5',
    name: 'Notre Dame University – Louaize',
    location: 'Zouk Mosbeh, Lebanon',
    fit: 89,
    programs: ['Electrical & Computer Engineering', 'Mechanical Engineering'],
    type: 'safety',
    color: '#003366',
    note: 'No BME department. ECE or MechE with biomedical focus through electives and senior design project.',
  },
  {
    id: 'uf-6',
    name: 'Cornell University',
    location: 'Ithaca, NY',
    fit: 82,
    programs: ['Biomedical Engineering (BS)', 'ECE'],
    type: 'reach',
    color: '#b31b1b',
  },
  {
    id: 'uf-7',
    name: 'University of Pennsylvania',
    location: 'Philadelphia, PA',
    fit: 78,
    programs: ['Bioengineering (BS)', 'Computer Science'],
    type: 'reach',
    color: '#011f5b',
  },
  {
    id: 'uf-8',
    name: 'Columbia University',
    location: 'New York, NY',
    fit: 76,
    programs: ['Biomedical Engineering (BS)', 'Electrical Engineering'],
    type: 'reach',
    color: '#175ca8',
  },
];

/* ── Counselor Actions ── */

export const COUNSELOR_ACTIONS: CounselorAction[] = [
  {
    id: 'ca-1',
    title: 'Finalize Wearable Prototype v2 documentation',
    description: 'Complete the validation report for Prototype v2 (BLE connectivity, flexible PCB, <5% mean error). This is the strongest portfolio artifact for biomedical engineering applications to AUB and Cornell.',
    priority: 'high',
    domain: 'SYS/ENG',
    status: 'in-progress',
  },
  {
    id: 'ca-2',
    title: 'Prepare ENG 603 final presentation',
    description: 'Week 8 presentation is the capstone deliverable. Structure around the full design journey — biosignal theory, prototype iterations, signal processing pipeline, and accuracy validation results.',
    priority: 'high',
    domain: 'COL/COM',
    status: 'pending',
  },
  {
    id: 'ca-3',
    title: 'Strengthen CRE/DES domain portfolio evidence',
    description: 'CRE/DES is at Developing level. Document the 3 design iterations from Week 4 (form factor sketches, ergonomic analysis, 3D-printed enclosure) with annotated photos and design rationale.',
    priority: 'medium',
    domain: 'CRE/DES',
    status: 'pending',
  },
  {
    id: 'ca-4',
    title: 'Draft personal statement around health-tech journey',
    description: 'Outline your essay around the ENG 603 arc — from understanding biosignals to building a working wearable. Universities like AUB and UPenn value narrative coherence between projects and stated interests.',
    priority: 'medium',
    domain: 'Applications',
    status: 'pending',
  },
  {
    id: 'ca-5',
    title: 'Request recommendation from ENG 603 instructor',
    description: 'Your SYS/ENG performance and systems-thinking growth are well-documented. Ask the instructor before Week 8 ends while evidence is fresh — especially for the Peer Reviewer and Lab Warrior achievements.',
    priority: 'medium',
    domain: 'Applications',
    status: 'pending',
  },
  {
    id: 'ca-6',
    title: 'Explore summer research at AUB Faculty of Medicine',
    description: 'AUB\'s Biomedical Engineering department runs summer research placements. Your wearable sensor work aligns with their health monitoring research group. Deadline is typically April.',
    priority: 'low',
    domain: 'Extracurricular',
    status: 'pending',
  },
  {
    id: 'ca-7',
    title: 'Develop AI domain through a follow-up project',
    description: 'AI domain is the lowest index. Consider a small project applying ML to the PPG sensor data (e.g., anomaly detection or activity classification) to demonstrate A6: Human–AI Interaction competency.',
    priority: 'low',
    domain: 'AI',
    status: 'pending',
  },
];

/* ── Qualitative Notes ── */

export const QUALITATIVE_NOTES: QualitativeNote[] = [
  {
    id: 'qn-1',
    quote: 'Exceptional systems thinker — consistently connects biosignal theory to prototype decisions. During Week 5 demo, explained the causal chain from PPG sensor physics to heart rate extraction with rare clarity for a Grade 12 student.',
    author: 'Dr. Nadia Khoury',
    role: 'ENG 603 Instructor',
    date: '2026-02-18',
  },
  {
    id: 'qn-2',
    quote: 'Growth in SOC/LEAD has been remarkable. Initially worked solo, now actively leads peer debugging sessions and gave constructive feedback to 3+ peers on their sensor circuits. Earned the Peer Reviewer badge deservedly.',
    author: 'Prof. Rami Haddad',
    role: 'Lab Facilitator',
    date: '2026-02-10',
  },
  {
    id: 'qn-3',
    quote: 'Went well beyond the Week 3 requirements — independently explored FFT applications and built a Python-based frequency spectrum visualizer. This self-directed learning style is a strong signal for university readiness.',
    author: 'Ms. Lara Mansour',
    role: 'Academic Advisor',
    date: '2026-01-28',
  },
  {
    id: 'qn-4',
    quote: 'The wearable form factor design was genuinely innovative — a sweat-resistant, flexible PCB approach that none of the other students considered. The review panel was impressed during the midterm presentation. Strong CRE/DES potential.',
    author: 'Eng. Karim Saab',
    role: 'Design Mentor',
    date: '2026-02-03',
  },
  {
    id: 'qn-5',
    quote: 'ID domain is developing well. Articulated clear connections between the wearable project and long-term career interests in health technology. Reflective journal entries show genuine self-analysis and future-oriented agency.',
    author: 'Ms. Lara Mansour',
    role: 'Academic Advisor',
    date: '2026-02-24',
  },
];

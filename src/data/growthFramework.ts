/* ──────────────────────────────────────────────────────────────────────
   Growth Framework — Types & Skill Taxonomy
   4-tier developmental measurement architecture
   ────────────────────────────────────────────────────────────────────── */

// ─── Enums & Constants ───────────────────────────────────────────────

export type DomainCode = 'CRE' | 'SYS' | 'SOC' | 'WELL' | 'ID' | 'AI';
export type PerformanceLevel = 'A' | 'B' | 'C';
export type Trend = 'rising' | 'stable' | 'declining';

export const DOMAIN_META: Record<DomainCode, { name: string; label: string; color: string }> = {
  CRE:  { name: 'Creative Expression & Design Intelligence', label: 'CRE/DES',  color: '#a78bfa' },
  SYS:  { name: 'Systems & Critical Thinking',               label: 'SYS/ENG',  color: '#60a5fa' },
  SOC:  { name: 'Social Collaboration',                       label: 'SOC/LEAD', color: '#34d399' },
  WELL: { name: 'Performance Regulation & Recovery Systems',  label: 'WELL',     color: '#fbbf24' },
  ID:   { name: 'Identity Development',                       label: 'ID',       color: '#f472b6' },
  AI:   { name: 'Digital & Algorithmic Agency',               label: 'AI',       color: '#22d3ee' },
};

// ─── Skill Taxonomy ──────────────────────────────────────────────────

export interface SkillLevel {
  level: PerformanceLevel;
  descriptor: string;
}

export interface SkillDefinition {
  id: string;          // e.g. "G1", "C3", "S5"
  name: string;
  domain: DomainCode;
  levels: SkillLevel[];
}

export const SKILLS: SkillDefinition[] = [
  // ── CRE: Creative Expression & Design Intelligence ──
  { id: 'G1', name: 'Problem Framing & Opportunity Definition', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Identifies friction in immediate environment or object use' },
    { level: 'B', descriptor: 'Defines audience/context problem with clarity, perception, usability' },
    { level: 'C', descriptor: 'Frames systemic or behavioral problem with constraints + purpose' },
  ]},
  { id: 'G2', name: 'Divergent Exploration & Alternative Modeling', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Generates multiple concrete ideas' },
    { level: 'B', descriptor: 'Generates alternatives under explicit constraints (audience, format, rules)' },
    { level: 'C', descriptor: 'Generates strategy-level concepts with trade-offs and positioning' },
  ]},
  { id: 'G3', name: 'Human & Context Modeling', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Designs for a real user / basic needs' },
    { level: 'B', descriptor: 'Designs for audience interpretation (what they notice, understand, feel)' },
    { level: 'C', descriptor: 'Designs for behavioral flows & interaction logic (digital/physical systems)' },
  ]},
  { id: 'G4', name: 'Structural Coherence & Rule Consistency', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Parts fit together; basic consistency' },
    { level: 'B', descriptor: 'Uses a defined design system across outputs' },
    { level: 'C', descriptor: 'Integrates multi-layer systems (function, narrative, identity, behavior)' },
  ]},
  { id: 'G5', name: 'Iterative Refinement Using Feedback', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Revises after feedback' },
    { level: 'B', descriptor: 'Tests and improves using structured critique/constraints' },
    { level: 'C', descriptor: 'Iterates using failure modes, usability reasoning, or performance metrics' },
  ]},
  { id: 'G6', name: 'Design Justification & Trade-Off Reasoning', domain: 'CRE', levels: [
    { level: 'A', descriptor: 'Explains choice and one compromise' },
    { level: 'B', descriptor: 'Justifies choices with audience + constraints' },
    { level: 'C', descriptor: 'Articulates trade-offs, opportunity cost, and second-order effects' },
  ]},

  // ── SYS: Systems & Critical Thinking ──
  { id: 'C1', name: 'System Representation & Boundary Definition', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Lists components + simple connections' },
    { level: 'B', descriptor: 'Maps relationships, boundaries, and dependencies' },
    { level: 'C', descriptor: 'Models system behavior across scenarios; identifies leverage points' },
  ]},
  { id: 'C2', name: 'Mechanism & Causal Chain Explanation', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Links cause → effect in a simple chain' },
    { level: 'B', descriptor: 'Explains mechanisms with intermediate steps' },
    { level: 'C', descriptor: 'Explains multi-causal dynamics, feedback loops, unintended effects' },
  ]},
  { id: 'C3', name: 'Variable Isolation & Controlled Testing', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Changes one factor and observes' },
    { level: 'B', descriptor: 'Designs simple tests; records patterns' },
    { level: 'C', descriptor: 'Designs robust test plans; handles confounds and edge cases' },
  ]},
  { id: 'C4', name: 'Constraint & Trade-Off Modeling', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Identifies constraints' },
    { level: 'B', descriptor: 'Compares options under constraints' },
    { level: 'C', descriptor: 'Optimizes under competing objectives; documents rationale' },
  ]},
  { id: 'C5', name: 'Feedback, Debugging & Optimization Strategy', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Improves after a failed attempt' },
    { level: 'B', descriptor: 'Uses feedback to refine systematically' },
    { level: 'C', descriptor: 'Uses performance indicators, debugging logic, reliability thinking' },
  ]},
  { id: 'C6', name: 'Strategic Decision-Making Under Uncertainty', domain: 'SYS', levels: [
    { level: 'A', descriptor: 'Chooses with limited resources; explains priority' },
    { level: 'B', descriptor: 'Makes decisions with incomplete rules/info; defends choice' },
    { level: 'C', descriptor: 'Evaluates risk, downside, second-order effects; scenario reasoning' },
  ]},

  // ── SOC: Social Collaboration ──
  { id: 'S1', name: 'Structured Communication Clarity', domain: 'SOC', levels: [
    { level: 'A', descriptor: 'Communicates ideas understandably' },
    { level: 'B', descriptor: 'Communicates with structure + examples for audience' },
    { level: 'C', descriptor: 'Communicates under constraints (time, ambiguity, skepticism)' },
  ]},
  { id: 'S2', name: 'Perspective Integration & Active Listening', domain: 'SOC', levels: [
    { level: 'A', descriptor: "Accurately restates others' points" },
    { level: 'B', descriptor: "Integrates others' input into improved group output" },
    { level: 'C', descriptor: 'Synthesizes conflicting views into a coherent shared model' },
  ]},
  { id: 'S3', name: 'Constructive Disagreement & Conflict Navigation', domain: 'SOC', levels: [
    { level: 'A', descriptor: 'Critiques respectfully' },
    { level: 'B', descriptor: 'Challenges logic and proposes alternatives' },
    { level: 'C', descriptor: 'De-escalates conflict, preserves truth-seeking and group function' },
  ]},
  { id: 'S4', name: 'Collective Decision Architecture', domain: 'SOC', levels: [
    { level: 'A', descriptor: 'Participates in group decisions' },
    { level: 'B', descriptor: 'Helps group choose a method and reach closure' },
    { level: 'C', descriptor: 'Designs decision processes (criteria, voting, consensus, timeboxing)' },
  ]},
  { id: 'S5', name: 'Negotiation & Interest Balancing', domain: 'SOC', levels: [
    { level: 'A', descriptor: 'Compromises and explains trade' },
    { level: 'B', descriptor: 'Identifies priorities vs non-negotiables' },
    { level: 'C', descriptor: 'Creates mutual-gain trades; documents exchange logic' },
  ]},
  { id: 'S6', name: 'Adaptive Leadership & Role Modulation', domain: 'SOC', levels: [
    { level: 'A', descriptor: 'Identifies their role' },
    { level: 'B', descriptor: 'Rotates roles intentionally; supports group needs' },
    { level: 'C', descriptor: 'Selects leadership behavior based on situation and constraints' },
  ]},

  // ── WELL: Performance Regulation & Recovery Systems ──
  { id: 'W1', name: 'Somatic Signal Awareness', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Recognizes basic body signals (fatigue, tension)' },
    { level: 'B', descriptor: 'Links signals to performance (focus, coordination)' },
    { level: 'C', descriptor: 'Anticipates overload; monitors patterns across time' },
  ]},
  { id: 'W2', name: 'Cognitive Focus Control', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Restores attention with prompts' },
    { level: 'B', descriptor: 'Uses a personal focus strategy toolkit' },
    { level: 'C', descriptor: 'Adapts focus under pressure, distraction, and multi-task contexts' },
  ]},
  { id: 'W3', name: 'Pressure & Stress Modulation', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Identifies stress response' },
    { level: 'B', descriptor: 'Uses regulation strategies during challenge' },
    { level: 'C', descriptor: 'Maintains performance under pressure; recovers quickly after error' },
  ]},
  { id: 'W4', name: 'Recovery & Reset Strategy', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Uses simple reset techniques' },
    { level: 'B', descriptor: 'Matches reset technique to need (mental vs physical)' },
    { level: 'C', descriptor: 'Designs recovery plan using constraints (sleep, schedule, workload)' },
  ]},
  { id: 'W5', name: 'Preparation & Readiness Planning', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Prepares for a task with a basic plan' },
    { level: 'B', descriptor: 'Uses pre-performance routines' },
    { level: 'C', descriptor: 'Builds readiness systems (sleep, fuel, practice, environment)' },
  ]},
  { id: 'W6', name: 'Sustainable Performance Architecture', domain: 'WELL', levels: [
    { level: 'A', descriptor: 'Adopts one supportive habit' },
    { level: 'B', descriptor: 'Builds consistent routines' },
    { level: 'C', descriptor: 'Maintains sustainable habits under real-life variability and trade-offs' },
  ]},

  // ── ID: Identity Development ──
  { id: 'I1', name: 'Value Identification & Clarification', domain: 'ID', levels: [
    { level: 'A', descriptor: 'Identifies admired values in others' },
    { level: 'B', descriptor: 'Articulates personal values with examples' },
    { level: 'C', descriptor: 'Prioritizes values under trade-offs and pressure' },
  ]},
  { id: 'I2', name: 'Trait-to-Behavior Mapping', domain: 'ID', levels: [
    { level: 'A', descriptor: 'Describes traits as actions' },
    { level: 'B', descriptor: 'Identifies patterns across contexts' },
    { level: 'C', descriptor: 'Predicts how traits shape decisions and outcomes' },
  ]},
  { id: 'I3', name: 'Developmental Mindset & Growth Awareness', domain: 'ID', levels: [
    { level: 'A', descriptor: 'Understands skills grow with effort' },
    { level: 'B', descriptor: 'Uses feedback and failure productively' },
    { level: 'C', descriptor: 'Designs deliberate practice and improvement loops' },
  ]},
  { id: 'I4', name: 'Reflective Self-Analysis', domain: 'ID', levels: [
    { level: 'A', descriptor: "Reflects on what worked / what didn't" },
    { level: 'B', descriptor: 'Identifies strengths, tendencies, triggers' },
    { level: 'C', descriptor: 'Uses reflection to change behavior intentionally' },
  ]},
  { id: 'I5', name: 'Identity Coherence & Integration', domain: 'ID', levels: [
    { level: 'A', descriptor: 'Connects values to simple choices' },
    { level: 'B', descriptor: 'Connects roles, values, and habits' },
    { level: 'C', descriptor: 'Forms a coherent "why" across contexts; handles contradictions' },
  ]},
  { id: 'I6', name: 'Future-Oriented Agency', domain: 'ID', levels: [
    { level: 'A', descriptor: 'Sets a small personal growth goal' },
    { level: 'B', descriptor: 'Sets plans and monitors progress' },
    { level: 'C', descriptor: 'Shapes direction strategically; aligns actions to long-term intent' },
  ]},

  // ── AI: Digital & Algorithmic Agency ──
  { id: 'A1', name: 'Algorithm Awareness', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Recognizes feeds respond to behavior' },
    { level: 'B', descriptor: 'Explains how rules/features shape outcomes' },
    { level: 'C', descriptor: 'Explains model limits (bias, error, uncertainty)' },
  ]},
  { id: 'A2', name: 'Data & Digital Trace Understanding', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Knows actions create persistent data' },
    { level: 'B', descriptor: 'Understands collection, storage, sharing pathways' },
    { level: 'C', descriptor: 'Evaluates downstream consequences (replication, misuse, reputation)' },
  ]},
  { id: 'A3', name: 'Critical Evaluation of Digital Content', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Checks basic credibility' },
    { level: 'B', descriptor: 'Identifies bias, manipulation, weak evidence' },
    { level: 'C', descriptor: 'Verifies with triangulation; distinguishes claims vs proof' },
  ]},
  { id: 'A4', name: 'Responsible Digital Conduct', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Follows safety norms' },
    { level: 'B', descriptor: 'Applies ethical decision rules in scenarios' },
    { level: 'C', descriptor: 'Manages trade-offs between convenience, impact, integrity' },
  ]},
  { id: 'A5', name: 'Risk & Privacy Reasoning', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Identifies risky sharing' },
    { level: 'B', descriptor: 'Uses privacy practices and boundaries' },
    { level: 'C', descriptor: 'Threat-models risks and chooses mitigation strategies' },
  ]},
  { id: 'A6', name: 'Human–AI Interaction Strategy', domain: 'AI', levels: [
    { level: 'A', descriptor: 'Uses AI tools with caution' },
    { level: 'B', descriptor: 'Prompts effectively + checks outputs' },
    { level: 'C', descriptor: 'Maintains epistemic control: validation, limits, and appropriate delegation' },
  ]},
];

// ─── Tier 1: Atomic Skill Evidence ──────────────────────────────────

export interface AtomicEvidence {
  skillId: string;
  domainCode: DomainCode;
  performanceValue: number;          // 0–100 demonstrated competence
  evidenceStrength: number;          // 0–1   how much observable behavior supports the rating
  contextualConfidence: number;      // 0–1   reliability of measurement environment
  stabilizedScore: number;           // computed: adjusted toward midpoint when evidence is low
  studioCode: string;
  weekNumber: number;
  timestamp: string;
  // Separate experience indicators (preserved for analytical clarity)
  expressedInterest: number;         // 0–100
  perceivedChallenge: number;        // 0–100
}

// ─── Tier 2: Domain Index ────────────────────────────────────────────

export interface SkillIndex {
  skillId: string;
  currentLevel: PerformanceLevel;
  stabilizedScore: number;           // 0–100
  evidenceCount: number;
  evidenceStrength: number;          // aggregated 0–1
  recentTrend: Trend;
}

export interface YearlySnapshot {
  year: string;                      // e.g. "2024-2025"
  index: number;                     // 0–100
}

export interface DomainIndex {
  domainCode: DomainCode;
  currentIndex: number;              // 0–100 reliability-weighted
  previousIndex: number;             // last period
  evidenceSufficiency: boolean;      // false → flagged for insufficient data
  skills: SkillIndex[];
  yearlyProgression: YearlySnapshot[];
}

// ─── Tier 3: Cross-Domain Pattern Modeling ───────────────────────────

export interface AlignmentPair {
  domainCode: DomainCode;
  interest: number;                  // 0–100 expressed interest aggregate
  performance: number;               // 0–100 domain index
}

export interface TransferMetric {
  skillId: string;
  crossContextConsistency: number;   // 0–1  (1 = appears identically across studios)
  contextsObserved: number;
}

export interface VelocityMetric {
  domainCode: DomainCode;
  velocity: number;                  // positive = accelerating, negative = decelerating
}

export interface StabilityMetric {
  domainCode: DomainCode;
  stability: number;                 // 0–1  (1 = perfectly consistent across contexts)
}

export interface CrossDomainPatterns {
  interestPerformanceAlignment: AlignmentPair[];
  transferability: TransferMetric[];
  identityBehaviorCoherence: number; // 0–1
  growthVelocity: VelocityMetric[];
  stability: StabilityMetric[];
}

// ─── Tier 4: Grade 12 Synthesis ──────────────────────────────────────

export interface DevelopmentalSynthesis {
  capabilitySignature: Record<DomainCode, number>;  // stabilized domain indices
  adaptiveDecisionMaking: number;     // 0–100
  identityCoherenceIndex: number;     // 0–100
  learningAutonomyIndicator: number;  // 0–100
}

// ─── Full Student Growth Profile ─────────────────────────────────────

export interface StudentGrowthProfile {
  studentId: string;
  studentName: string;
  gradeLevel: number;
  domainIndices: DomainIndex[];                // Tier 2
  crossDomainPatterns: CrossDomainPatterns;     // Tier 3
  synthesis: DevelopmentalSynthesis;            // Tier 4
}

// ─── Helpers ─────────────────────────────────────────────────────────

export function getSkillsForDomain(domain: DomainCode): SkillDefinition[] {
  return SKILLS.filter(s => s.domain === domain);
}

export function getSkillById(id: string): SkillDefinition | undefined {
  return SKILLS.find(s => s.id === id);
}

export const DOMAIN_CODES: DomainCode[] = ['CRE', 'SYS', 'SOC', 'WELL', 'ID', 'AI'];

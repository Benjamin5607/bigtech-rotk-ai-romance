export type FactionId = 'openai_ms' | 'google_anthropic' | 'meta_llama' | 'niche_startups';

export type DifficultyMode = 'easy' | 'normal' | 'hard';

export type AutoAssignStrategy =
  | 'stat_specialist'  // 최고 능력치 전문성 우선
  | 'trait_synergy'   // 특성/특기 시너지 우선
  | 'priority_first'  // P0/Critical 고위험 우선 집중
  | 'energy_balance'  // 고에너지/충성도 작업량 균등 배분
  | 'rookie_growth';  // 신입/육성 장수 우선배치

export interface AutoAssignOptions {
  strategy?: AutoAssignStrategy;
  maxOfficersPerTask?: number;
  overwriteExisting?: boolean;
}

export interface AdvisorRecommendation {
  id: string;
  type: 'gate' | 'assign_officers' | 'gpu_supply' | 'raci' | 'crisis' | 'garrison' | 'chapter';
  titleKo: string;
  titleEn: string;
  descriptionKo: string;
  descriptionEn: string;
  actionTextKo: string;
  actionTextEn: string;
  targetView?: 'csuite' | 'officers' | 'waterfall' | 'agile' | 'worldmap' | 'tianxia' | 'campaign' | 'raci' | 'crisis';
  actionType: 'pass_gate' | 'auto_assign_tasks' | 'auto_raci' | 'auto_garrison' | 'nav_gpu' | 'nav_crisis';
}

export interface OfficerStats {
  architecture: number;      // 아키텍처/설계 (1-100)
  promptFineTuning: number;  // 프롬프트/파인튜닝/RLHF (1-100)
  infraCompute: number;      // 인프라/GPU/네트워크 (1-100)
  sopDocs: number;           // SOP/문서화/온보딩 (1-100)
  orgComm: number;           // 조직소통/리더십 (1-100)
}

export interface OfficerTrait {
  id: string;
  name: string;
  description: string;
  effectText: string;
}

export type OfficerRole =
  | 'Chief Executive'
  | 'Chief Scientist'
  | 'Lead Architect'
  | 'Infra Wizard'
  | 'Senior Engineer'
  | 'AI Researcher'
  | 'Junior PM';

export interface Officer {
  id: string;
  rotkOriginalName: string; // 삼국지 10 원본 장수명 (예: 조조, 제갈량, 관우)
  name: string;             // AI 특화 명칭 (예: J.J. Cho Chief Architect)
  role: OfficerRole;
  factionId: FactionId | null; // null이면 재야/무소속
  stats: OfficerStats;
  traits: string[];         // 특성 ID 목록
  salary: number;           // 월 연봉 (천 달러 단위)
  loyalty: number;          // 충성도 (0-100)
  energy: number;           // 체력/사기 (0-100)
  burnout: boolean;         // 번아웃 여부
  onboardingPenaltySprints: number; // 온보딩 페널티 남은 스프린트 수
  currentTaskId: string | null;
  avatarBg: string;         // 아바타 색상
  bio: string;
  /** Assigned garrison / governor city */
  cityId: string | null;
  /** Reputation across the AI realm (0-100) */
  fame: number;
  /** Charisma / recruitment appeal (maps from orgComm) */
  charm: number;
  /** Strategic intelligence (maps from architecture + promptFineTuning) */
  intelligence: number;
  /** Military / infra combat strength (maps from infraCompute) */
  warAbility: number;
  /** Domestic governance (maps from sopDocs) */
  domesticAbility: number;
}

export type CityRegion = 'NA' | 'EU' | 'APAC' | 'ME';

/** ROTK-style strategic city / province node on the world map */
export interface City {
  id: string;
  name: string;
  nameEn: string;
  region: CityRegion;
  /** Map X position 0–100 (percent) */
  x: number;
  /** Map Y position 0–100 (percent) */
  y: number;
  ownerFactionId: FactionId;
  development: number;       // 0-100
  defense: number;
  gpuCapacity: number;
  monthlyIncome: number;   // $k/month added to runway
  garrisonOfficerIds: string[];
  unrest: number;          // 0-100
}

/** Alias — cities are provinces in ROTK terminology */
export type Province = City;

export type DiplomacyStatus = 'war' | 'neutral' | 'ally' | 'trade';

export interface DiplomacyRelation {
  fromFaction: FactionId;
  toFaction: FactionId;
  status: DiplomacyStatus;
  /** Favor toward target faction (-100..100) */
  favor: number;
}

export type BondType = 'sworn' | 'rival' | 'mentor' | 'none';

export interface OfficerBond {
  officerA: string;
  officerB: string;
  affinity: number;        // 0-100
  bondType: BondType;
}

export interface ChapterRewards {
  runway?: number;         // $M
  fame?: number;
  development?: number;    // applied to capital city
  h100?: number;
  blackwell?: number;
}

export interface CampaignChapter {
  id: string;
  scenarioId: ScenarioId;
  index: number;
  title: string;
  titleEn: string;
  narrative: string;
  narrativeEn: string;
  speakerIds: string[];
  unlockCondition: string;
  rewards: ChapterRewards;
  completed: boolean;
  /** Opening CG art path */
  openingCg?: string;
}

export interface Faction {
  id: FactionId;
  name: string;
  alias: string;            // 삼국지 세력비유 (예: 위나라 격, 촉/오 연합 격)
  leaderId: string;
  leaderName: string;
  capitalRunway: number;    // 백만 달러 ($M)
  dailyBurnRate: number;    // 천 달러/일 ($k/day)
  computeH100: number;      // H100 GPU 보유 수량
  computeBlackwell: number; // Blackwell GPU 보유 수량
  powerCapacityGW: number;  // GW 단위 전력 수급량
  marketShare: number;      // 시장 점유율 (%)
  techDebt: number;         // 기술 부채 지수 (0-100)
  slaRate: number;          // SLA 서비스 유지율 (%)
  isBankrupt?: boolean;
  color: string;            // Tailwind/HEX 테마색
  logoSymbol: string;
}

export interface GateRequirement {
  minH100: number;
  minBlackwell: number;
  minSOPScore: number;
  compliancePassed: boolean;
  minInfraPoints: number;
}

export interface WaterfallPhase {
  id: string;
  index: number;
  name: string;
  description: string;
  durationDays: number;
  remainingDays: number;
  progress: number; // 0 - 100
  gateRequirements: GateRequirement;
  status: 'locked' | 'in_progress' | 'gate_review' | 'completed';
  mandatoryCompliance: boolean;
}

export type AgileTaskType =
  | 'Infrastructure'
  | 'PostTraining'
  | 'SOPDocs'
  | 'LegacyIntegration'
  | 'SecurityAudit'
  | 'Quantization';

export type AgileTaskStatus = 'todo' | 'in_progress' | 'review' | 'done';

/** PMP RACI role codes */
export type RaciCode = 'R' | 'A' | 'C' | 'I';

/** Lean Six Sigma / DMAIC process stage */
export type DmaicStage = 'Define' | 'Measure' | 'Analyze' | 'Improve' | 'Control';

/** PMP process group */
export type PmpProcessGroup =
  | 'Initiating'
  | 'Planning'
  | 'Executing'
  | 'Monitoring & Controlling'
  | 'Closing';

export interface RaciAssignment {
  officerId: string;
  code: RaciCode;
}

export interface AgileTask {
  id: string;
  title: string;
  description: string;
  type: AgileTaskType;
  complexity: 'Easy' | 'Medium' | 'Hard' | 'Critical';
  requiredPoints: number;
  completedPoints: number;
  assignedOfficerIds: string[];
  status: AgileTaskStatus;
  sprintCreated: number;
  riskTriggerChance: number; // %
  // PMP / Lean Six Sigma fields
  wbsCode?: string;
  processGroup?: PmpProcessGroup;
  dmaicStage?: DmaicStage;
  priority?: 'P0' | 'P1' | 'P2' | 'P3';
  dueSprint?: number;
  acceptanceCriteria?: string[];
  raci?: RaciAssignment[];
  storyPoints?: number;
}

/** Project-level deliverable / work package for RACI matrix */
export interface WorkPackage {
  id: string;
  wbsCode: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  processGroup: PmpProcessGroup;
  dmaicStage: DmaicStage;
  raci: RaciAssignment[];
}

/** Crisis / Incident Response Playbook (ITIL + PMP Risk Response) */
export type IncidentSeverity = 'SEV1' | 'SEV2' | 'SEV3' | 'SEV4';
export type RiskResponseStrategy = 'Avoid' | 'Mitigate' | 'Transfer' | 'Accept' | 'Escalate';

export interface CrisisPlaybookStep {
  id: string;
  order: number;
  title: string;
  titleEn: string;
  action: string;
  actionEn: string;
  ownerRole: string;
  slaMinutes: number;
}

export interface CrisisPlaybook {
  id: string;
  name: string;
  nameEn: string;
  triggerEventId: string | null; // linked RiskEvent id, or custom
  severity: IncidentSeverity;
  category: string;
  categoryEn: string;
  strategy: RiskResponseStrategy;
  rtoMinutes: number;  // Recovery Time Objective
  rpoMinutes: number;  // Recovery Point Objective
  communicationPlan: string;
  communicationPlanEn: string;
  steps: CrisisPlaybookStep[];
  assignedCommanderId: string | null;
  lastDrillDate: string | null;
  readinessScore: number; // 0-100
}

export type ScenarioId = 'scenario_1_2024' | 'scenario_2_llama' | 'scenario_3_stargate' | 'scenario_4_agentic';

export interface Scenario {
  id: ScenarioId;
  title: string;
  subtitle: string;
  yearSpan: string;
  bgStory: string;
  playerFactionId: FactionId;
  initialRunway: number;
  initialH100: number;
  initialBlackwell: number;
  phases: WaterfallPhase[];
  initialTasks: AgileTask[];
}

export interface EventOption {
  id: string;
  label: string;
  description: string;
  costRunway?: number;      // Runway 차감/증가 ($M)
  techDebtDelta?: number;   // 기술부채 변동
  delayDays?: number;       // 워터폴 지연 일수
  loyaltyDelta?: number;    // 장수 충성도 변동
}

export interface RiskEvent {
  id: string;
  rotkEventName: string;   // 삼국지 10 이벤트명
  aiEventName: string;     // AI 시대 이벤트명
  description: string;
  speakerName: string;
  speakerRole: string;
  impactType: 'waterfall_delay' | 'agile_disruption' | 'waterfall_change' | 'agile_rollback' | 'strategic_pivot';
  impactText: string;
  options: EventOption[];
}

export interface GameLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'danger' | 'success';
}

export interface SoundEffect {
  type: 'sprint_start' | 'task_complete' | 'gate_passed' | 'risk_warning' | 'click' | 'victory';
}

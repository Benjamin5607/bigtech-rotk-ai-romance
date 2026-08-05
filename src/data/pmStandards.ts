import {
  WorkPackage,
  CrisisPlaybook,
  PmpProcessGroup,
  DmaicStage
} from '../types/game';

export const DEFAULT_WORK_PACKAGES: WorkPackage[] = [
  {
    id: 'wp_1_1',
    wbsCode: '1.1',
    name: 'GPU/네트워크 인프라 수급 및 온보딩',
    nameEn: 'GPU/Network Infrastructure Procurement & Onboarding',
    description: 'Blackwell/H100 클러스터 계약, InfiniBand 백본, 외주 인력 온보딩',
    descriptionEn: 'Blackwell/H100 cluster contracts, InfiniBand backbone, contractor onboarding',
    processGroup: 'Planning',
    dmaicStage: 'Define',
    raci: []
  },
  {
    id: 'wp_1_2',
    wbsCode: '1.2',
    name: 'Post-training / RLHF 파이프라인',
    nameEn: 'Post-training / RLHF Pipeline',
    description: '데이터 정제, RLHF, 내부 Evals SOP 확립',
    descriptionEn: 'Data cleansing, RLHF, internal Evals SOP establishment',
    processGroup: 'Executing',
    dmaicStage: 'Improve',
    raci: []
  },
  {
    id: 'wp_2_1',
    wbsCode: '2.1',
    name: '보안·컴플라이언스 (EU AI Act)',
    nameEn: 'Security & Compliance (EU AI Act)',
    description: '규제 게이트, SOC2, 감사 대응',
    descriptionEn: 'Regulatory gates, SOC2, audit response',
    processGroup: 'Monitoring & Controlling',
    dmaicStage: 'Control',
    raci: []
  },
  {
    id: 'wp_2_2',
    wbsCode: '2.2',
    name: '모델 경량화 / Quantization',
    nameEn: 'Model Quantization & Edge Optimization',
    description: 'INT4/FP8 경량화 및 에지 인프라 최적화',
    descriptionEn: 'INT4/FP8 quantization and edge infra optimization',
    processGroup: 'Executing',
    dmaicStage: 'Improve',
    raci: []
  },
  {
    id: 'wp_3_1',
    wbsCode: '3.1',
    name: '전력 PPA / 메가클러스터 딜리버리',
    nameEn: 'Power PPA / Mega-cluster Delivery',
    description: 'GW급 전력 계약, 하드웨어 물류, 체크포인트 복구',
    descriptionEn: 'GW-scale power contracts, HW logistics, checkpoint recovery',
    processGroup: 'Planning',
    dmaicStage: 'Measure',
    raci: []
  },
  {
    id: 'wp_4_1',
    wbsCode: '4.1',
    name: '레거시 ERP/SAP 에이전트 통합',
    nameEn: 'Legacy ERP/SAP Agent Integration',
    description: 'SAP/Oracle 연동, Multi-Agent 워크플로우, 환각 가드레일',
    descriptionEn: 'SAP/Oracle connectors, multi-agent workflows, hallucination guardrails',
    processGroup: 'Executing',
    dmaicStage: 'Analyze',
    raci: []
  },
  {
    id: 'wp_5_1',
    wbsCode: '5.1',
    name: '프로젝트 거버넌스 & 게이트 리뷰',
    nameEn: 'Project Governance & Gate Reviews',
    description: 'Waterfall Phase Gate, 예산, 이해관계자 보고',
    descriptionEn: 'Waterfall phase gates, budget, stakeholder reporting',
    processGroup: 'Monitoring & Controlling',
    dmaicStage: 'Control',
    raci: []
  }
];

export const DEFAULT_CRISIS_PLAYBOOKS: CrisisPlaybook[] = [
  {
    id: 'pb_gpu_cooling',
    name: 'GPU 냉각/InfiniBand 장애 대응',
    nameEn: 'GPU Cooling / InfiniBand Outage Response',
    triggerEventId: 'evt_gpu_cooling_down',
    severity: 'SEV1',
    category: '인프라 / 가용성',
    categoryEn: 'Infrastructure / Availability',
    strategy: 'Mitigate',
    rtoMinutes: 60,
    rpoMinutes: 15,
    communicationPlan: 'SEV1 선언 후 15분 내 C-Suite 브리핑. 고객 SLA 영향 시 30분 내 Status Page 게시.',
    communicationPlanEn: 'Declare SEV1 and brief C-Suite within 15 min. Post Status Page within 30 min if SLA impact.',
    steps: [
      {
        id: 's1', order: 1,
        title: '탐지 및 심각도 분류',
        titleEn: 'Detect & Classify Severity',
        action: '모니터링 알람 확인, 영향 범위(리전/노드) 산정 후 SEV 부여',
        actionEn: 'Confirm monitoring alerts, scope impacted regions/nodes, assign SEV',
        ownerRole: 'Infra Wizard', slaMinutes: 5
      },
      {
        id: 's2', order: 2,
        title: '격리 및 백업 리전 페일오버',
        titleEn: 'Isolate & Failover to Backup Region',
        action: '장애 존 트래픽 차단, 백업 리전으로 워크로드 전환',
        actionEn: 'Drain failed zone traffic; shift workloads to backup region',
        ownerRole: 'Lead Architect', slaMinutes: 20
      },
      {
        id: 's3', order: 3,
        title: '복구 및 사후 분석 (5-Why)',
        titleEn: 'Recover & Postmortem (5-Why)',
        action: '냉각/스위치 복구 후 Lean 5-Why 및 CAPA 등록',
        actionEn: 'Restore cooling/switches; run Lean 5-Why and log CAPA',
        ownerRole: 'Chief Scientist', slaMinutes: 120
      }
    ],
    assignedCommanderId: null,
    lastDrillDate: null,
    readinessScore: 40
  },
  {
    id: 'pb_talent_exit',
    name: '핵심 인재 이탈 대응',
    nameEn: 'Key Talent Exit Response',
    triggerEventId: 'evt_chief_scientist_poached',
    severity: 'SEV2',
    category: 'HR / 지식관리',
    categoryEn: 'HR / Knowledge Management',
    strategy: 'Mitigate',
    rtoMinutes: 1440,
    rpoMinutes: 0,
    communicationPlan: 'HR + 법무 협의 후 내부 공지. 고객 대면 메시지는 C-Suite 승인 필수.',
    communicationPlanEn: 'Align with HR/Legal before internal notice. Customer messaging requires C-Suite approval.',
    steps: [
      {
        id: 's1', order: 1,
        title: '지식 인수인계 체크리스트',
        titleEn: 'Knowledge Transfer Checklist',
        action: 'SOP/문서화 갭 분석, 핵심 레포·모델 권한 회수',
        actionEn: 'Gap analysis on SOP/docs; revoke critical repo/model access',
        ownerRole: 'SOP Master', slaMinutes: 240
      },
      {
        id: 's2', order: 2,
        title: '카운터오퍼 또는 승계 배치',
        titleEn: 'Counter-offer or Succession Placement',
        action: '연봉/스톡 재협상 또는 후임 RACI(A) 즉시 지정',
        actionEn: 'Renegotiate comp or immediately appoint succession Accountable',
        ownerRole: 'Chief Executive', slaMinutes: 480
      }
    ],
    assignedCommanderId: null,
    lastDrillDate: null,
    readinessScore: 35
  },
  {
    id: 'pb_eu_ai_act',
    name: '규제 긴급 대응 (EU AI Act)',
    nameEn: 'Regulatory Surge Response (EU AI Act)',
    triggerEventId: 'evt_eu_ai_act_passed',
    severity: 'SEV2',
    category: '컴플라이언스',
    categoryEn: 'Compliance',
    strategy: 'Avoid',
    rtoMinutes: 10080,
    rpoMinutes: 0,
    communicationPlan: '규제팀 워룸 개설. 일일 스탠드업으로 게이트 상태 공유.',
    communicationPlanEn: 'Open regulatory war room. Daily standup on gate status.',
    steps: [
      {
        id: 's1', order: 1,
        title: '갭 분석 (Control Chart)',
        titleEn: 'Gap Analysis (Control Chart)',
        action: '필수 통제항목 대비 현재 준수율 측정',
        actionEn: 'Measure current compliance vs mandatory controls',
        ownerRole: 'Lead Architect', slaMinutes: 480
      },
      {
        id: 's2', order: 2,
        title: '외주 감사/로펌 온보딩',
        titleEn: 'Engage Audit Firm / Counsel',
        action: 'SOW 체결 및 RACI(C)로 법무 자문 배치',
        actionEn: 'Sign SOW; place legal counsel as Consulted in RACI',
        ownerRole: 'Junior PM', slaMinutes: 1440
      }
    ],
    assignedCommanderId: null,
    lastDrillDate: null,
    readinessScore: 45
  },
  {
    id: 'pb_data_contam',
    name: '데이터 오염 / Model Collapse 대응',
    nameEn: 'Data Contamination / Model Collapse Response',
    triggerEventId: 'evt_data_contamination',
    severity: 'SEV1',
    category: '품질 / 모델',
    categoryEn: 'Quality / Model',
    strategy: 'Mitigate',
    rtoMinutes: 240,
    rpoMinutes: 60,
    communicationPlan: '학습 파이프라인 즉시 중단 공지. 연구팀 + 데이터팀 합동 war room.',
    communicationPlanEn: 'Halt training pipeline immediately. Joint research+data war room.',
    steps: [
      {
        id: 's1', order: 1,
        title: '체크포인트 롤백',
        titleEn: 'Checkpoint Rollback',
        action: '오염 이전 스냅샷으로 롤백, 파이프라인 freeze',
        actionEn: 'Roll back to pre-contamination snapshot; freeze pipeline',
        ownerRole: 'Chief Scientist', slaMinutes: 30
      },
      {
        id: 's2', order: 2,
        title: '데이터 정제 DMAIC',
        titleEn: 'Data Cleansing DMAIC',
        action: 'Define→Measure→Analyze→Improve→Control로 재정제 스프린트',
        actionEn: 'Run Define→Measure→Analyze→Improve→Control re-cleansing sprint',
        ownerRole: 'AI Researcher', slaMinutes: 720
      }
    ],
    assignedCommanderId: null,
    lastDrillDate: null,
    readinessScore: 50
  },
  {
    id: 'pb_price_war',
    name: '경쟁사 가격 전쟁 / BM 피벗',
    nameEn: 'Competitor Price War / BM Pivot',
    triggerEventId: 'evt_rival_price_cut_90',
    severity: 'SEV2',
    category: '전략 / 시장',
    categoryEn: 'Strategy / Market',
    strategy: 'Escalate',
    rtoMinutes: 2880,
    rpoMinutes: 0,
    communicationPlan: '이사회급 피벗 옵션 브리핑. 영업팀 고객 유지 스크립트 배포.',
    communicationPlanEn: 'Board-level pivot briefing. Distribute customer retention scripts to sales.',
    steps: [
      {
        id: 's1', order: 1,
        title: 'BM 옵션 분석 (VOC)',
        titleEn: 'BM Option Analysis (VOC)',
        action: '고객 VOC 수집 후 가격 인하 vs 에이전트 특화 피벗 결정',
        actionEn: 'Gather VOC; decide price match vs agent-specialization pivot',
        ownerRole: 'Chief Executive', slaMinutes: 720
      },
      {
        id: 's2', order: 2,
        title: '백로그 재구성 (WIP 제한)',
        titleEn: 'Backlog Rebaseline (WIP Limit)',
        action: '기존 수익성 백로그 동결, 신규 차별화 백로그만 WIP 허용',
        actionEn: 'Freeze legacy monetization backlog; allow only differentiation WIP',
        ownerRole: 'Junior PM', slaMinutes: 480
      }
    ],
    assignedCommanderId: null,
    lastDrillDate: null,
    readinessScore: 30
  }
];

export const PROCESS_GROUPS: PmpProcessGroup[] = [
  'Initiating', 'Planning', 'Executing', 'Monitoring & Controlling', 'Closing'
];

export const DMAIC_STAGES: DmaicStage[] = [
  'Define', 'Measure', 'Analyze', 'Improve', 'Control'
];

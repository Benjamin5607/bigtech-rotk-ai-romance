import { Scenario } from '../types/game';

export const SCENARIOS: Scenario[] = [
  {
    id: 'scenario_1_2024',
    title: '시나리오 1: 《블랙웰(Blackwell) 쟁탈전과 프론티어의 벽》',
    subtitle: '2024년 - 엔비디아 차세대 칩 수급전 및 Post-training 무한 경쟁',
    yearSpan: '2024 Q1 - 2024 Q4',
    bgStory: '엔비디아의 차세대 B200/Blackwell 칩 수급에 글로벌 빅테크들의 사운이 걸렸습니다. 추론 비용을 10배 낮추고 Multi-modal 및 Long-context 성능을 극대화하기 위한 프론티어 모델 전쟁이 시작됩니다.',
    playerFactionId: 'openai_ms',
    initialRunway: 8500,
    initialH100: 45000,
    initialBlackwell: 2000,
    phases: [
      {
        id: 'p1_infra',
        index: 1,
        name: 'Phase 1: Blackwell 인프라 수급 & 네트워크 온보딩',
        description: '수만 장 규모의 GPU 클러스터 데이터센터 인프라 수급 및 시스코/오라클 네트워크 백본 계약 온보딩',
        durationDays: 60,
        remainingDays: 60,
        progress: 0,
        gateRequirements: {
          minH100: 40000,
          minBlackwell: 8000,
          minSOPScore: 60,
          compliancePassed: true,
          minInfraPoints: 100
        },
        status: 'in_progress',
        mandatoryCompliance: true
      },
      {
        id: 'p1_post_train',
        index: 2,
        name: 'Phase 2: Post-training(RLHF) & 내부 Evals 구축',
        description: '데이터 정제 파이프라인 구축, 내부 Evals(평가) 시스템 준비 및 SOP 확립',
        durationDays: 90,
        remainingDays: 90,
        progress: 0,
        gateRequirements: {
          minH100: 45000,
          minBlackwell: 12000,
          minSOPScore: 80,
          compliancePassed: true,
          minInfraPoints: 200
        },
        status: 'locked',
        mandatoryCompliance: true
      },
      {
        id: 'p1_frontier_release',
        index: 3,
        name: 'Phase 3: Frontier 1.0 글로벌 릴리즈 & Market Cap 장악',
        description: '초거대 멀티모달 프론티어 모델 안정화 및 SLA 99.8% 달성',
        durationDays: 120,
        remainingDays: 120,
        progress: 0,
        gateRequirements: {
          minH100: 50000,
          minBlackwell: 15000,
          minSOPScore: 90,
          compliancePassed: true,
          minInfraPoints: 350
        },
        status: 'locked',
        mandatoryCompliance: true
      }
    ],
    initialTasks: [
      {
        id: 'task_s1_01',
        title: 'NVIDIA B200 Blackwell 1차 물량 확보 계약',
        description: '엔비디아 CEO 및 서플라이 체인과의 긴급 협상을 통해 차세대 GPU 10,000장 확보',
        type: 'Infrastructure',
        complexity: 'Hard',
        requiredPoints: 120,
        completedPoints: 0,
        assignedOfficerIds: ['off_001'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 15
      },
      {
        id: 'task_s1_02',
        title: 'InfiniBand / RoCE 네트워크 백본 튜닝',
        description: '시스코/오라클 네트워크 스위치 병목 제거 및 노드 간 패킷 손실 0% 달성',
        type: 'Infrastructure',
        complexity: 'Medium',
        requiredPoints: 80,
        completedPoints: 0,
        assignedOfficerIds: [],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 25
      },
      {
        id: 'task_s1_03',
        title: 'Post-training RLHF 합성 데이터 정제 파이프라인',
        description: '환각 방지를 위한 1,000만 건 고품질 RLHF 피드백 데이터 생성 및 노이즈 필터링',
        type: 'PostTraining',
        complexity: 'Hard',
        requiredPoints: 100,
        completedPoints: 0,
        assignedOfficerIds: ['off_013'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 10
      },
      {
        id: 'task_s1_04',
        title: '외주 전문 검수 인력 온보딩 & SOP 작성',
        description: '새로 투입된 30명의 외주 데이터 레이블러 및 엔지니어 온보딩 가이드라인 가동',
        type: 'SOPDocs',
        complexity: 'Easy',
        requiredPoints: 50,
        completedPoints: 0,
        assignedOfficerIds: ['off_009'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 5
      }
    ]
  },
  {
    id: 'scenario_2_llama',
    title: '시나리오 2: 《메타 라마(Llama)의 적벽대전: 오픈소스의 반격》',
    subtitle: '2024~2025년 - 무료 공개 오픈소스 모델 vs 폐쇄형 구독 모델 전쟁',
    yearSpan: '2024 Q3 - 2025 Q2',
    bgStory: 'Meta가 독점적 프론티어 모델 진영을 와해시키기 위해 초거대 Llama 3/4 모델을 전 세계에 전면 무료로 공개했습니다. 폐쇄형 진영은 엔터프라이즈 보안과 가성비 양면에서 불화살을 맞게 됩니다.',
    playerFactionId: 'meta_llama',
    initialRunway: 6000,
    initialH100: 55000,
    initialBlackwell: 6000,
    phases: [
      {
        id: 'p2_security',
        index: 1,
        name: 'Phase 1: 엔터프라이즈 보안 패키지 & 마이그레이션 로드맵',
        description: '오픈소스 모델의 온프레미스 도입을 위한 기업용 보안 규제 통과 및 법적 책임 가이드라인 확정',
        durationDays: 70,
        remainingDays: 70,
        progress: 0,
        gateRequirements: {
          minH100: 50000,
          minBlackwell: 8000,
          minSOPScore: 70,
          compliancePassed: true,
          minInfraPoints: 120
        },
        status: 'in_progress',
        mandatoryCompliance: true
      },
      {
        id: 'p2_quant',
        index: 2,
        name: 'Phase 2: 초경량화 Quantization & Fine-tuning 스프린트',
        description: 'INT4/FP8 Quantization 적용으로 단일 GPU 가동률 300% 향상 및 에지 인프라 최적화',
        durationDays: 90,
        remainingDays: 90,
        progress: 0,
        gateRequirements: {
          minH100: 55000,
          minBlackwell: 12000,
          minSOPScore: 85,
          compliancePassed: true,
          minInfraPoints: 240
        },
        status: 'locked',
        mandatoryCompliance: true
      }
    ],
    initialTasks: [
      {
        id: 'task_s2_01',
        title: 'Llama-4 405B FP8 경량화 파이프라인',
        description: '405B 파라미터 거대 모델을 FP8/INT4로 양산 경량화하여 추론 연산비용 90% 인하',
        type: 'Quantization',
        complexity: 'Critical',
        requiredPoints: 150,
        completedPoints: 0,
        assignedOfficerIds: ['off_007'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 20
      },
      {
        id: 'task_s2_02',
        title: '엔터프라이즈 SOC2 / ISO 27001 보안 패키지',
        description: '기업 고객 유치를 위한 오픈소스 데이터 유출 방지 및 온프레미스 암호화 라우팅',
        type: 'SecurityAudit',
        complexity: 'Hard',
        requiredPoints: 110,
        completedPoints: 0,
        assignedOfficerIds: ['off_014'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 15
      }
    ]
  },
  {
    id: 'scenario_3_stargate',
    title: '시나리오 3: 《스타게이트(Stargate) 메가클러스터와 전력 대란》',
    subtitle: '2025년 - 기가와트(GW) 급 초대형 데이터센터와 원자력 전력 계약',
    yearSpan: '2025 Q1 - 2025 Q4',
    bgStory: '단일 데이터센터 단계를 넘어 수십만 장의 GPU를 하나로 묶는 기가와트(GW) 급 메가 데이터센터 구축 경쟁이 발발했습니다. 전력망 한계와 원자력 발전소 PPA 계약, 분산 학습 복구 자동화가 핵심입니다.',
    playerFactionId: 'google_anthropic',
    initialRunway: 7200,
    initialH100: 48000,
    initialBlackwell: 15000,
    phases: [
      {
        id: 'p3_power',
        index: 1,
        name: 'Phase 1: 기가와트(GW) 전력 수급 (PPA) 및 원자력 계약',
        description: 'SMR(소형모듈원자로) 및 친환경 원자력 발전 PPA 장기 계약 체결 및 탄소 규제 통과',
        durationDays: 80,
        remainingDays: 80,
        progress: 0,
        gateRequirements: {
          minH100: 50000,
          minBlackwell: 18000,
          minSOPScore: 75,
          compliancePassed: true,
          minInfraPoints: 200
        },
        status: 'in_progress',
        mandatoryCompliance: true
      },
      {
        id: 'p3_fault_tolerance',
        index: 2,
        name: 'Phase 2: 분산 학습 병목 제거 & 체크포인트 복구 자동화',
        description: '노드 고장 시 0.1초 내 자동 체크포인트 롤백 및 하드웨어 인프라 리소스 자동 재배치',
        durationDays: 100,
        remainingDays: 100,
        progress: 0,
        gateRequirements: {
          minH100: 60000,
          minBlackwell: 25000,
          minSOPScore: 90,
          compliancePassed: true,
          minInfraPoints: 380
        },
        status: 'locked',
        mandatoryCompliance: true
      }
    ],
    initialTasks: [
      {
        id: 'task_s3_01',
        title: 'SMR 원자력 데이터센터 PPA 계약 체결',
        description: '1.2GW 원자력 전력 수급 승인 및 주정부 환경 규제 통과 프로세스',
        type: 'Infrastructure',
        complexity: 'Critical',
        requiredPoints: 160,
        completedPoints: 0,
        assignedOfficerIds: ['off_003'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 30
      },
      {
        id: 'task_s3_02',
        title: '수만 노드 실시간 체크포인트 분산 복구 엔진',
        description: 'GPU 고장 시 학습 롤백 시간을 기존 4시간에서 10초로 단축시키는 자동화 시스템',
        type: 'Infrastructure',
        complexity: 'Hard',
        requiredPoints: 120,
        completedPoints: 0,
        assignedOfficerIds: ['off_002'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 15
      }
    ]
  },
  {
    id: 'scenario_4_agentic',
    title: '시나리오 4: 《에이전트(Agentic AI) 패권전과 레거시 대격변》',
    subtitle: '2025~2026년 - ERP/SAP 연동, 자율 에이전트 워크플로우 & 엔터프라이즈 정복',
    yearSpan: '2025 Q3 - 2026 Q3',
    bgStory: '단순 챗봇 시대가 끝나고, 스스로 생각하여 SQL을 치고 기업 내부 ERP/SAP 시스템을 제어하는 자율형 에이전트(Multi-Agent) 시대가 도래했습니다. 레거시 통합과 환각 차단이 성패를 가릅니다.',
    playerFactionId: 'openai_ms',
    initialRunway: 9000,
    initialH100: 60000,
    initialBlackwell: 30000,
    phases: [
      {
        id: 'p4_legacy',
        index: 1,
        name: 'Phase 1: 레거시 시스템 (SAP / Global DB) 하이브리드 인프라 연동',
        description: '글로벌 500대 기업 SAP, Oracle, SQL 레거시 통합 및 외주 컨설팅 인력 100명 온보딩',
        durationDays: 90,
        remainingDays: 90,
        progress: 0,
        gateRequirements: {
          minH100: 55000,
          minBlackwell: 25000,
          minSOPScore: 85,
          compliancePassed: true,
          minInfraPoints: 250
        },
        status: 'in_progress',
        mandatoryCompliance: true
      },
      {
        id: 'p4_agent_workflow',
        index: 2,
        name: 'Phase 2: Multi-Agent 자율 워크플로우 & 환각(Hallucination) 방지',
        description: 'Agentic SOP 개정, 루프 고사(Infinite Loop) 방지 검증기 및 SLA 99.9% 달성',
        durationDays: 110,
        remainingDays: 110,
        progress: 0,
        gateRequirements: {
          minH100: 65000,
          minBlackwell: 35000,
          minSOPScore: 95,
          compliancePassed: true,
          minInfraPoints: 450
        },
        status: 'locked',
        mandatoryCompliance: true
      }
    ],
    initialTasks: [
      {
        id: 'task_s4_01',
        title: 'SAP / Oracle ERP 레거시 자율 에이전트 커넥터',
        description: '글로벌 ERP DB 구조를 자동 파싱하고 안심 트랜잭션을 일으키는 에이전트 커넥터',
        type: 'LegacyIntegration',
        complexity: 'Critical',
        requiredPoints: 180,
        completedPoints: 0,
        assignedOfficerIds: ['off_008'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 25
      },
      {
        id: 'task_s4_02',
        title: 'Multi-Agent 루프 고사 및 환각 방지 검증 가드레일',
        description: '에이전트가 잘못된 명령어 반복 실행으로 자본을 소진하지 않도록 2차 검증 레이어 통합',
        type: 'SecurityAudit',
        complexity: 'Hard',
        requiredPoints: 130,
        completedPoints: 0,
        assignedOfficerIds: ['off_001', 'off_009'],
        status: 'todo',
        sprintCreated: 1,
        riskTriggerChance: 20
      }
    ]
  }
];

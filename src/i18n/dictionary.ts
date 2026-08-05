export type Locale = 'ko' | 'en';

const dict = {
  // Nav
  nav_csuite: { ko: '상황실 (C-Suite Dashboard)', en: 'War Room (C-Suite Dashboard)' },
  nav_officers: { ko: '장수록 (650 AI 인재 DB)', en: 'Officer DB (650 AI Talent)' },
  nav_waterfall: { ko: '워터폴 로드맵 (거시 전략)', en: 'Waterfall Roadmap (Macro)' },
  nav_agile: { ko: '애자일 스프린트 보드 (미시 전장)', en: 'Agile Sprint Board (Micro)' },
  nav_worldmap: { ko: 'Compute 파워 천하 삼분지계 Map', en: 'Global Compute Power Map' },
  nav_tianxia: { ko: '천하도 (전략 내정·외교)', en: 'Tianxia Map (Strategy & Diplomacy)' },
  nav_campaign: { ko: '연의 chronicle (Campaign)', en: 'Campaign Chronicle (Story)' },
  nav_raci: { ko: 'RACI 매트릭스 (역할·직무)', en: 'RACI Matrix (Roles & Duties)' },
  nav_crisis: { ko: '위기대응 매뉴얼 (Playbook)', en: 'Crisis Response Playbook' },

  // Common
  lang_ko: { ko: '한국어', en: '한국어' },
  lang_en: { ko: 'English', en: 'English' },
  language: { ko: '언어', en: 'Language' },
  save: { ko: '저장', en: 'Save' },
  cancel: { ko: '취소', en: 'Cancel' },
  close: { ko: '닫기', en: 'Close' },
  create: { ko: '생성', en: 'Create' },
  edit: { ko: '수정', en: 'Edit' },
  delete: { ko: '삭제', en: 'Delete' },
  assign: { ko: '배치', en: 'Assign' },
  unassign: { ko: '배치 해제', en: 'Unassign' },
  search: { ko: '검색', en: 'Search' },
  player: { ko: '플레이어', en: 'Player' },
  pause: { ko: '일시 정지', en: 'Pause' },
  resume: { ko: '게임 재개', en: 'Resume' },
  none: { ko: '없음', en: 'None' },

  // RACI
  raci_title: { ko: 'PMP RACI 매트릭스 — 역할·직무·책임 할당', en: 'PMP RACI Matrix — Roles, Duties & Accountability' },
  raci_subtitle: {
    ko: '삼국지 장수 직무 부여처럼, PMP RACI(Responsible / Accountable / Consulted / Informed)로 워크패키지별 책임을 명확히 합니다.',
    en: 'Like assigning duties to ROTK officers, clarify ownership per work package via PMP RACI (Responsible / Accountable / Consulted / Informed).'
  },
  raci_legend_r: { ko: 'R — Responsible (실행 책임자)', en: 'R — Responsible (Does the work)' },
  raci_legend_a: { ko: 'A — Accountable (최종 의사결정권자, 1명만)', en: 'A — Accountable (Final decision maker, one only)' },
  raci_legend_c: { ko: 'C — Consulted (자문 / 양방향)', en: 'C — Consulted (Two-way input)' },
  raci_legend_i: { ko: 'I — Informed (통보 / 단방향)', en: 'I — Informed (One-way updates)' },
  raci_wbs: { ko: 'WBS 코드', en: 'WBS Code' },
  raci_work_package: { ko: '워크패키지', en: 'Work Package' },
  raci_process_group: { ko: 'PMP 프로세스 그룹', en: 'PMP Process Group' },
  raci_dmaic: { ko: 'DMAIC 단계', en: 'DMAIC Stage' },
  raci_add_wp: { ko: '워크패키지 추가', en: 'Add Work Package' },
  raci_set_role: { ko: 'RACI 역할 지정', en: 'Set RACI Role' },
  raci_validation: { ko: 'RACI 검증', en: 'RACI Validation' },
  raci_valid_ok: { ko: '모든 워크패키지에 Accountable(A) 1명이 지정됨', en: 'Every work package has exactly one Accountable (A)' },
  raci_valid_fail: { ko: 'Accountable(A) 미지정 또는 중복 워크패키지 존재', en: 'Missing or duplicate Accountable (A) on some packages' },
  raci_officer_picker: { ko: '장수 선택', en: 'Select Officer' },
  raci_no_officers: { ko: '자사 소속 장수가 없습니다. 장수록에서 영입하세요.', en: 'No officers in your faction. Recruit from Officer DB.' },

  // Task / Sprint PMP
  task_wbs: { ko: 'WBS', en: 'WBS' },
  task_priority: { ko: '우선순위', en: 'Priority' },
  task_acceptance: { ko: '수락 기준 (Acceptance Criteria)', en: 'Acceptance Criteria' },
  task_process_group: { ko: '프로세스 그룹', en: 'Process Group' },
  task_dmaic: { ko: 'DMAIC', en: 'DMAIC' },
  task_story_points: { ko: '스토리 포인트', en: 'Story Points' },
  task_raci_assign: { ko: 'RACI 테스크 어사인', en: 'RACI Task Assignment' },
  task_new_pmp: { ko: 'PMP 형식 백로그 생성', en: 'Create PMP-format Backlog Item' },
  sprint_board_title: { ko: '애자일 마이크로 스프린트 전장 (2-Week Agile Sprint Board)', en: 'Agile Micro Sprint Battlefield (2-Week Board)' },
  sprint_board_sub: {
    ko: 'PMP Executing + Lean WIP 제한. RACI 기반으로 장수를 어사인하고 수락 기준으로 Done을 판정합니다.',
    en: 'PMP Executing + Lean WIP limits. Assign officers via RACI and gate Done on acceptance criteria.'
  },

  // Crisis Playbook
  crisis_title: { ko: '위기대응 매뉴얼 (Incident Response Playbook)', en: 'Crisis Response Playbook' },
  crisis_subtitle: {
    ko: 'ITIL Incident / PMP Risk Response / Lean Six Sigma Control을 결합한 실무형 플레이북입니다. SEV·RTO/RPO·의사소통 계획·단계별 대응을 구성하세요.',
    en: 'Operational playbooks combining ITIL Incident, PMP Risk Response, and LSS Control. Configure SEV, RTO/RPO, comms plan, and step-by-step response.'
  },
  crisis_add: { ko: '플레이북 추가', en: 'Add Playbook' },
  crisis_severity: { ko: '심각도 (Severity)', en: 'Severity' },
  crisis_strategy: { ko: '위험 대응 전략', en: 'Risk Response Strategy' },
  crisis_rto: { ko: 'RTO (복구 목표 시간)', en: 'RTO (Recovery Time Objective)' },
  crisis_rpo: { ko: 'RPO (복구 시점 목표)', en: 'RPO (Recovery Point Objective)' },
  crisis_commander: { ko: '사고 지휘관 (Incident Commander)', en: 'Incident Commander' },
  crisis_comms: { ko: '의사소통 계획', en: 'Communication Plan' },
  crisis_steps: { ko: '대응 단계 (Runbook Steps)', en: 'Response Steps (Runbook)' },
  crisis_readiness: { ko: '준비도 (Readiness)', en: 'Readiness Score' },
  crisis_drill: { ko: '모의훈련 실시', en: 'Run Tabletop Drill' },
  crisis_link_event: { ko: '연동 리스크 이벤트', en: 'Linked Risk Event' },
  crisis_minutes: { ko: '분', en: 'min' },
  crisis_category: { ko: '분류', en: 'Category' },
  crisis_activate: { ko: '플레이북 활성화 (이벤트 대응)', en: 'Activate Playbook (Respond)' },
  crisis_empty: { ko: '등록된 플레이북이 없습니다.', en: 'No playbooks configured yet.' },

  // Dashboard bits used in new screens
  runway: { ko: '런웨이', en: 'Runway' },
  tech_debt: { ko: '기술 부채', en: 'Tech Debt' },

  // Tianxia / Strategy Map
  tianxia_title: { ko: '천하도 — 글로벌 AI 영토 전략', en: 'Tianxia Map — Global AI Territory Strategy' },
  tianxia_subtitle: {
    ko: '24개 거점 도시의 내정·수비·외교·전쟁을 지휘하십시오. ROTK 10식 영토 경영을 AI 빅테크 판도에 접목했습니다.',
    en: 'Command domestic development, garrisons, diplomacy, and war across 24 hub cities. ROTK 10–style realm management meets Big Tech AI geopolitics.'
  },
  tianxia_select_city: { ko: '지도에서 도시를 선택하세요', en: 'Select a city on the map' },
  tianxia_income_summary: { ko: '자국 월 수입 합계', en: 'Total monthly income (your cities)' },
  city_owner: { ko: '소유 세력', en: 'Owner' },
  city_development: { ko: '개발도', en: 'Development' },
  city_defense: { ko: '수비', en: 'Defense' },
  city_income: { ko: '월 수입', en: 'Monthly Income' },
  city_unrest: { ko: '민심', en: 'Unrest' },
  city_garrison: { ko: '수비대', en: 'Garrison' },
  city_no_garrison: { ko: '배치된 장수 없음', en: 'No officers assigned' },
  city_develop: { ko: '내정 개발', en: 'Develop City' },
  city_assign_officer: { ko: '장수 배치', en: 'Assign Officer' },
  city_raid: { ko: '습격 (약탈)', en: 'Raid (Loot)' },
  city_seize: { ko: '점령', en: 'Seize City' },
  diplomacy_title: { ko: '외교', en: 'Diplomacy' },
  diplomacy_war: { ko: '전쟁', en: 'War' },
  diplomacy_ally: { ko: '동맹', en: 'Alliance' },

  // Campaign Chronicle
  campaign_title: { ko: '《AI 연의》 Campaign Chronicle', en: 'AI Romance Campaign Chronicle' },
  campaign_subtitle: {
    ko: '시나리오별 8장의 서사. ROTK 대서사시 톤으로 AI 역사를 재현합니다.',
    en: 'Eight chapters per scenario. ROTK epic tone mapped to AI industry history.'
  },
  campaign_progress: { ko: '진행', en: 'Progress' },
  campaign_chapter: { ko: '제', en: 'Ch.' },
  campaign_complete: { ko: '장 완료 — 보상 수령', en: 'Complete Chapter — Claim Rewards' },
  campaign_completed: { ko: '완료된 장', en: 'Chapter Completed' },
  campaign_select_chapter: { ko: '왼쪽에서 장을 선택하여 서사를 읽으세요', en: 'Select a chapter on the left to read the narrative' },
  reward_fame: { ko: '명성', en: 'Fame' },

  // C-Suite Dashboard
  war_room_title: { ko: 'AI 상황실 (C-Suite War Room)', en: 'AI War Room (C-Suite)' },
  gpu_bid: { ko: 'GPU 수급 긴급 입찰', en: 'Emergency GPU Supply Bid' },
  sprint_board_link: { ko: '스프린트 보드 전장', en: 'Sprint Board Battlefield' },
  capital_runway: { ko: '자본 런웨이 (Capital Runway)', en: 'Capital Runway' },
  daily_burn: { ko: '일일 소모액 (Burn)', en: 'Daily Burn' },
  gpu_cluster: { ko: 'GPU Compute 보유 클러스터', en: 'GPU Compute Cluster' },
  blackwell_next_gen: { ko: 'Blackwell (차세대)', en: 'Blackwell (Next-gen)' },
  gpu_units: { ko: '장', en: 'units' },
  market_share: { ko: '시장 점유율 & 전력 수급', en: 'Market Share & Power Supply' },
  datacenter_power: { ko: '데이터센터 전력', en: 'Data Center Power' },
  sla_tech_debt: { ko: 'SLA 유지율 & 기술 부채', en: 'SLA Uptime & Tech Debt' },
  waterfall_phase_status: { ko: '현재 거시 워터폴 Phase 게이트 현황', en: 'Active Waterfall Phase Gate Status' },
  gate_review_waiting: { ko: '검수 리뷰 대기 (Gate Review)', en: 'Gate Review Pending' },
  phase_in_progress: { ko: 'Phase 진행 중', en: 'Phase In Progress' },
  remaining_days: { ko: '잔여', en: 'Remaining' },
  progress_pct: { ko: '진행률', en: 'Progress' },
  days_unit: { ko: '일', en: 'days' },
  gate_checklist: { ko: '게이트 통과 필요 조건 (Gate Checklist)', en: 'Gate Pass Requirements (Checklist)' },
  pass_gate_request: { ko: '게이트 검수 승인 요청 (Pass Gate)', en: 'Request Gate Approval (Pass Gate)' },
  bigtech_market_share: { ko: 'BigTech 삼국 시장 점유율 세력도', en: 'BigTech Three Kingdoms Market Share' },
  total_officers_label: { ko: '총 장수 인원', en: 'Total Officers' },
  my_faction_officers: { ko: '자사 소속', en: 'Your Faction' },
  officers_count_suffix: { ko: '명', en: '' },
  live_feed: { ko: '실시간 프로젝트 시뮬레이션 로그 (Live Feed)', en: 'Live Project Simulation Feed' },
  recent_logs: { ko: '최근 {n}개 로그 기록', en: 'Last {n} log entries' },
  gpu_bid_contract: { ko: '엔비디아 GPU 수급 입찰 계약', en: 'NVIDIA GPU Supply Bid Contract' },
  gpu_chipset: { ko: 'GPU 칩셋 종류', en: 'GPU Chipset Type' },
  blackwell_price: { ko: 'B200 Blackwell ($40k/장)', en: 'B200 Blackwell ($40k/unit)' },
  h100_price: { ko: 'H100 Tensor Core ($25k/장)', en: 'H100 Tensor Core ($25k/unit)' },
  purchase_qty: { ko: '구매 수량 (장)', en: 'Purchase Quantity (units)' },
  estimated_cost: { ko: '예상 지출 금액', en: 'Estimated Cost' },
  current_runway: { ko: '현재 보유 Runway', en: 'Current Runway' },
  confirm_contract: { ko: '계약 체결 및 수급', en: 'Sign Contract & Procure' },

  // Waterfall Roadmap
  waterfall_title: { ko: '거시 워터폴 마스터 로드맵 (Waterfall Phase Gate Master Plan)', en: 'Macro Waterfall Master Roadmap (Phase Gate Plan)' },
  waterfall_subtitle: {
    ko: '2026 Q3 \'Agentic Enterprise 2.0\' 글로벌 릴리즈를 향한 거시 마일스톤 단계입니다. 각 Phase 게이트 검수를 통과해야만 다음 전략 단계로 진입할 수 있으며, 지연 시 막대한 Daily Runway 손실이 발생합니다.',
    en: 'Macro milestones toward the global Q3 2026 "Agentic Enterprise 2.0" release. Each phase gate must pass before advancing; delays incur heavy daily runway losses.'
  },
  active_macro_phase: { ko: '현재 활성 거시 Phase', en: 'Active Macro Phase' },
  gate_passed: { ko: '통과 완료 (Passed)', en: 'Passed' },
  gate_locked: { ko: '잠김 (Locked)', en: 'Locked' },
  baseline_duration: { ko: '기준 기간', en: 'Baseline Duration' },
  phase_gate_progress: { ko: 'Phase 게이트 진행률', en: 'Phase Gate Progress' },
  gate_inspection_criteria: { ko: 'Phase Gate 검수 조건 (Gate Inspection Criteria)', en: 'Phase Gate Inspection Criteria' },
  gate_pass_required: { ko: '게이트 통과 필수', en: 'Gate Pass Required' },
  pass_waterfall_gate: { ko: '게이트 검수 승인 및 다음 Phase 진입 (Pass Waterfall Gate)', en: 'Approve Gate & Enter Next Phase (Pass Waterfall Gate)' },
  h100_tensor_core: { ko: 'H100 Tensor Core', en: 'H100 Tensor Core' },
  blackwell_gpu: { ko: 'Blackwell GPU', en: 'Blackwell GPU' },

  // Officer List
  officers_title: { ko: '빅테크 장수록 (650 AI Officers Database)', en: 'BigTech Officer Roster (650 AI Officers)' },
  officers_subtitle: {
    ko: '삼국지 10의 650명 장수들을 모티브로 한 AI 아키텍트, 수석 연구원, 인프라 마법사 및 PM 인재 풀입니다.',
    en: '650 ROTK-inspired AI architects, chief scientists, infra wizards, and PM talent pool.'
  },
  total_officers_count: { ko: '총 장수', en: 'Total Officers' },
  my_officers_count: { ko: '자사 소속', en: 'Your Faction' },
  search_results: { ko: '검색 결과', en: 'Search Results' },
  search_officers: { ko: '장수명 (예: 조조, 제갈량), AI 이름, 역할 검색...', en: 'Search by ROTK name (e.g. Cao Cao, Zhuge Liang), AI name, role...' },
  filter_all_factions: { ko: '전체 세력 소속', en: 'All Factions' },
  filter_mine: { ko: '자사 (플레이어 세력)', en: 'My Faction (Player)' },
  free_agent: { ko: '재야 (무소속 / 스카우트 가능)', en: 'Free Agent (Unaffiliated / Scoutable)' },
  filter_openai_ms: { ko: 'OpenAI / MS (위나라 격)', en: 'OpenAI / MS (Wei Realm)' },
  filter_google_anthropic: { ko: 'Google / Anthropic (촉/오 격)', en: 'Google / Anthropic (Shu/Wu Alliance)' },
  filter_meta_llama: { ko: 'Meta Llama Alliance', en: 'Meta Llama Alliance' },
  filter_niche_startups: { ko: 'Agentic Startups Union', en: 'Agentic Startups Union' },
  sort_total: { ko: '능력치 총합 순', en: 'Total Stats' },
  sort_arch: { ko: '아키텍처 스탯 순', en: 'Architecture' },
  sort_prompt: { ko: '프롬프트/파인튜닝 순', en: 'Prompt / Fine-tuning' },
  sort_infra: { ko: '인프라/GPU 스탯 순', en: 'Infra / GPU' },
  sort_sop: { ko: 'SOP/문서화 순', en: 'SOP / Documentation' },
  sort_comm: { ko: '조직소통 스탯 순', en: 'Org Communication' },
  sort_salary: { ko: '월 연봉 순', en: 'Monthly Salary' },
  stat_architecture: { ko: '아키텍처', en: 'Architecture' },
  stat_prompt: { ko: '프롬프트/RLHF', en: 'Prompt / RLHF' },
  stat_infra: { ko: '인프라/GPU', en: 'Infra / GPU' },
  stat_sop: { ko: 'SOP 문서화', en: 'SOP Docs' },
  stat_org_comm: { ko: '조직소통', en: 'Org Comm' },
  no_traits: { ko: '특성 없음', en: 'No traits' },
  onboarding_penalty: { ko: '온보딩 페널티 ({n}스프린트)', en: 'Onboarding penalty ({n} sprints)' },
  salary_per_month: { ko: 'k/월', en: 'k/mo' },
  page_of: { ko: '페이지 {current} / {total} (총 {count} 명)', en: 'Page {current} / {total} ({count} total)' },
  previous_page: { ko: '이전', en: 'Previous' },
  next_page: { ko: '다음', en: 'Next' },
  chronicle: { ko: '열전/Chronicle', en: 'Chronicle' },
  summary: { ko: '요약', en: 'Summary' },
  recruit: { ko: '스카우트 영입 (Signing Bonus ${bonus}M)', en: 'Scout & Recruit (Signing Bonus ${bonus}M)' },
  unaffiliated: { ko: '재야(무소속)', en: 'Free Agent' },

  // Event Modal
  event_emergency_title: { ko: '삼국지 10 AI 리스크 긴급 돌발 상황', en: 'ROTK10 AI Risk Emergency Event' },
  csuite_response_options: { ko: 'C-Suite 대응 전략 옵션 선택:', en: 'C-Suite Strategic Response Options:' },

  // Victory / Game Over
  victory_title: { ko: '천하 통일: AI 글로벌 패권 장악!', en: 'Unified Realm: Global AI Hegemony Secured!' },
  victory_body: {
    ko: '축하합니다! 모든 거시 워터폴 마일스톤 게이트를 돌파하고 2026 AI 대격변 패권전에서 승리하셨습니다.',
    en: 'Congratulations! You cleared every macro Waterfall gate and won the 2026 AI upheaval hegemony war.'
  },
  restart: { ko: '새로운 시나리오 도전하기', en: 'Start a New Scenario' },
  gameover_title: { ko: '자본 소진: 프로젝트 부도 (Game Over)', en: 'Capital Depleted: Project Bankruptcy (Game Over)' },
  gameover_body: {
    ko: '자본 런웨이가 완전 소진되어 프로젝트가 중단되었습니다. 인프라 계약과 인재 채용 지출을 효율적으로 재배치해 보십시오.',
    en: 'Runway fully exhausted — the project has halted. Rebalance infra contracts and talent spend more efficiently.'
  },
  retry_simulation: { ko: '시뮬레이션 재도전', en: 'Retry Simulation' },

  // Sprint Board columns
  col_todo: { ko: 'To Do (백로그)', en: 'To Do (Backlog)' },
  col_in_progress: { ko: 'In Progress (진행)', en: 'In Progress' },
  col_review: { ko: 'Review (검수)', en: 'Review' },
  col_done: { ko: 'Done (완료)', en: 'Done' },
  sprint_label: { ko: 'Sprint', en: 'Sprint' },
  task_title_placeholder: { ko: '과제 제목', en: 'Task title' },
  task_desc_placeholder: { ko: '상세 설명', en: 'Description' },

  // Compute World Map
  worldmap_subtitle: {
    ko: '전 세계 기가와트(GW) 급 데이터센터 메가 클러스터 및 InfiniBand 백본 네트워크 구축 세력 구도입니다.',
    en: 'Global gigawatt-scale data center megaclusters and InfiniBand backbone network control map.'
  },
  worldmap_cluster_distribution: { ko: '글로벌 인프라 대륙별 GPU 클러스터 분산도', en: 'Global GPU Cluster Distribution by Region' },
  worldmap_online: { ko: '실시간 연결 활성화 (Online)', en: 'Live Connections (Online)' },
  worldmap_arena: { ko: 'LMSYS Agent Arena 랭킹', en: 'LMSYS Agent Arena Rankings' },

  // Officer chronicle
  chronicle_empty: { ko: '이 장수의 열전 기록이 아직 편찬되지 않았습니다.', en: 'No chronicle entry has been compiled for this officer yet.' },
  bonds_title: { ko: '인연 / Bonds', en: 'Bonds & Affinity' },

  // Footer
  footer_copyright: {
    ko: '《빅테크 삼국지: AI 연의》 (BigTech Romance of the Three Kingdoms) © 2024~2026 IT Project Management Simulator.',
    en: 'BigTech Romance of the Three Kingdoms: AI Chronicle © 2024–2026 IT Project Management Simulator.'
  },
} as const;

export type I18nKey = keyof typeof dict;

export function t(key: I18nKey, locale: Locale): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[locale] || entry.ko;
}

export const RACI_CODE_LABELS: Record<'R' | 'A' | 'C' | 'I', { ko: string; en: string; color: string }> = {
  R: { ko: '실행(R)', en: 'Responsible', color: '#3b82f6' },
  A: { ko: '책임(A)', en: 'Accountable', color: '#f59e0b' },
  C: { ko: '자문(C)', en: 'Consulted', color: '#8b5cf6' },
  I: { ko: '통보(I)', en: 'Informed', color: '#64748b' }
};

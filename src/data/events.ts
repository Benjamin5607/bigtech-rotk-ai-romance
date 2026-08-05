import { RiskEvent } from '../types/game';

export const RISK_EVENTS: RiskEvent[] = [
  {
    id: 'evt_gpu_cooling_down',
    rotkEventName: '메뚜기 떼 / 역병 발생 (비상 상황)',
    aiEventName: 'GPU 클러스터 InfiniBand / 수냉식 냉각 계통 다운',
    description: '메인 데이터센터 2구역의 수냉식 냉각 펌프 고장과 InfiniBand 스위치 과열로 인해 15,000장의 H100 GPU 가동이 즉시 중단되었습니다!',
    speakerName: 'G.U. Guan',
    speakerRole: 'Lead Infra Wizard',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] 인프라 딜리버리 일정 +14일 연기. 백업 리전 긴급 우회 비용 발생.',
    options: [
      {
        id: 'opt_cool_1',
        label: '백업 서부 리전으로 트래픽 긴급 우회 ($150M 소모)',
        description: '즉시 예산을 투입하여 클라우드 백업 리전을 대여하고 딜리버리 지연을 최소화합니다.',
        costRunway: -150,
        delayDays: 3,
        techDebtDelta: 5
      },
      {
        id: 'opt_cool_2',
        label: '기존 냉각 계통 현장 긴급 수리 (14일 소요)',
        description: '추가 예산 집행 없이 현장 냉각 장비를 수리합니다. 개발 마일스톤이 지연됩니다.',
        costRunway: -20,
        delayDays: 14,
        techDebtDelta: 0
      }
    ]
  },
  {
    id: 'evt_chief_scientist_poached',
    rotkEventName: '핵심 장수의 야반도주 / 사망 (인재 유출)',
    aiEventName: '핵심 AI 수석 과학자(Chief Scientist) 경쟁사 이직',
    description: '핵심 알파 모델 아키텍처를 총괄하던 수석 과학자가 경쟁사의 $20M 주식 보상 스카우트 제안을 받고 이직 의사를 통보했습니다!',
    speakerName: 'W.X. Xun',
    speakerRole: 'SOP Master',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] 도메인 지식 파편화. SOP 작성 스탯이 낮을 경우 다음 3개 스프린트 속도 50% 저하.',
    options: [
      {
        id: 'opt_poach_1',
        label: '카운터 오퍼 및 스톡옵션 2배 재제시 ($200M)',
        description: '파격적인 보상안을 제시하여 수석 과학자를 잔류시킵니다. 충성도가 상승합니다.',
        costRunway: -200,
        loyaltyDelta: 30,
        delayDays: 0
      },
      {
        id: 'opt_poach_2',
        label: '이직 승인 및 내부 SOP 기반 직무 승계 진행',
        description: '이직을 받아들이고 내부 문서화(SOP)에 의존하여 후임자를 즉시 배치합니다.',
        costRunway: 0,
        loyaltyDelta: -10,
        techDebtDelta: 15,
        delayDays: 7
      }
    ]
  },
  {
    id: 'evt_eu_ai_act_passed',
    rotkEventName: '황제 칙령 / 조정의 긴급 감찰 (규제 강화)',
    aiEventName: 'EU AI Act & 글로벌 AI 안전 규제 긴급 통과',
    description: '유럽연합과 US FTC에서 고위험 AI 모델에 대한 기습 안전 법안을 통과시켰습니다. 즉각적인 워터폴 컴플라이언스 검수 마일스톤이 요구됩니다!',
    speakerName: 'Y.M. Sima',
    speakerRole: 'Lead Architect',
    impactType: 'waterfall_change',
    impactText: '[Waterfall 변경] 보안 및 컴플라이언스 필수 게이트 추가. 감사 및 외주 로펌 지출 발생.',
    options: [
      {
        id: 'opt_eu_1',
        label: '전담 로펌 및 글로벌 보안 감사팀 즉시 온보딩 ($100M)',
        description: '전문 컨설턴트를 투입하여 1주일 내로 컴플라이언스 기준을 완벽 통과합니다.',
        costRunway: -100,
        delayDays: 5,
        techDebtDelta: -10
      },
      {
        id: 'opt_eu_2',
        label: '내부 개발팀 긴급 차출 및 자체 규제 패치',
        description: '개발 인력을 보안 과제에 차출합니다. 진행 중이던 기능 개발 백로그가 멈춥니다.',
        costRunway: -10,
        delayDays: 12,
        techDebtDelta: 10
      }
    ]
  },
  {
    id: 'evt_data_contamination',
    rotkEventName: '군량미 부패 / 수송대 습격 (자원 오염)',
    aiEventName: '학습 데이터 오염 (Data Contamination / Model Collapse)',
    description: '웹 크롤링 데이터셋에 AI 생성 환각 텍스트 및 오염된 코드가 대량 유입되어 학습 중이던 모델의 성능이 오히려 저하되는 Model Collapse 현상이 발견되었습니다!',
    speakerName: 'K.L. Zhuge',
    speakerRole: 'Chief Scientist',
    impactType: 'agile_rollback',
    impactText: '[Agile 수정] 진행 중이던 모델 파인튜닝 백로그 롤백. 데이터 재정제 강제 스프린트 투입.',
    options: [
      {
        id: 'opt_data_1',
        label: '이전 정상 체크포인트로 전체 Rollback 및 데이터 재정제',
        description: '오염되기 전 스냅샷으로 롤백하고 합성 데이터 전처리 정제 스프린트에 인력을 집중합니다.',
        techDebtDelta: -15,
        delayDays: 10,
        costRunway: -50
      },
      {
        id: 'opt_data_2',
        label: '오염 데이터 필터링 핫패치 가동 (위험 부담)',
        description: '학습을 중단하지 않고 실시간 핫패치를 적용합니다. 기술 부채가 다소 증가합니다.',
        techDebtDelta: 20,
        delayDays: 2,
        costRunway: -10
      }
    ]
  },
  {
    id: 'evt_rival_price_cut_90',
    rotkEventName: '제갈량의 적벽 대화재 (시장 지형 대격변)',
    aiEventName: '경쟁사의 동급 모델 기습 오픈소스화 & 가격 90% 인하',
    description: '경쟁사(Meta/Google)가 당사 플래그십 모델과 동급의 AI 모델을 무료 오픈소스화하고 API 가격을 90% 기습 인하했습니다!',
    speakerName: 'J.J. Cho',
    speakerRole: 'Chief Executive',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] 비즈니스 모델(BM) 긴급 변경 필요. 기존 수익성 백로그 파기 및 차별화 에이전트 전환.',
    options: [
      {
        id: 'opt_pivot_1',
        label: 'API 가격 파격 인하 동참 & 엔터프라이즈 SLA 특화 피벗',
        description: '가격 경쟁에 맞불을 놓고 독보적인 기업용 SLA 및 하이브리드 지원으로 맞섭니다.',
        costRunway: -300,
        techDebtDelta: 0,
        delayDays: 0
      },
      {
        id: 'opt_pivot_2',
        label: '초거대 모델 대신 온디바이스 & 특화 에이전트로 전격 전환',
        description: '기존 과제 백로그를 파기하고 에이전트 자동화 플랫폼으로 개발 방향을 변경합니다.',
        costRunway: -80,
        techDebtDelta: 10,
        delayDays: 7
      }
    ]
  },
  {
    id: 'evt_blackwell_supply_crunch',
    rotkEventName: '군량 고갈 / 수송로 차단 (보급난)',
    aiEventName: 'NVIDIA Blackwell HBM3e 공급 차질 & TSMC CoWoS 병목',
    description: 'TSMC CoWoS 패키징 병목과 HBM3e 메모리 부족으로 Blackwell GPU 8,000장 납품이 6개월 지연되었습니다. Stargate 확장 일정이 위협받고 있습니다!',
    speakerName: 'J.J. Cho',
    speakerRole: 'Chief Executive',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] GPU 확장 마일스톤 +21일. H100 클러스터 과부하 위험.',
    options: [
      {
        id: 'opt_blackwell_1',
        label: 'AMD MI350X + Google TPU v6 혼합 클러스터 긴급 조달 ($220M)',
        description: 'NVIDIA 의존도를 낮추고 대체 가속기를 즉시 투입합니다.',
        costRunway: -220,
        delayDays: 5,
        techDebtDelta: 8
      },
      {
        id: 'opt_blackwell_2',
        label: 'H100 클러스터 과부하 가동 및 Blackwell 대기 (21일)',
        description: '추가 비용 없이 기존 GPU를 한계까지 돌립니다. 장기적 신뢰성 리스크.',
        costRunway: -15,
        delayDays: 21,
        techDebtDelta: 12
      }
    ]
  },
  {
    id: 'evt_safety_whistleblower',
    rotkEventName: '내부 간첩 발각 / 밀서 유출 (내부 고발)',
    aiEventName: 'AI Safety 연구원 7인단 공개 서한 & 미디어 폭로',
    description: '내부 AI Safety 팀 연구원들이 "모델 배포 속도가 안전 검증을 압도한다"는 12페이지 밀서를 NYT에 유출했습니다. 주가와 브랜드 신뢰가 급락 중!',
    speakerName: 'B.Y. Liu',
    speakerRole: 'Chief Executive',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] 핵심 Safety 스프린트 중단. 충성도 -15, PR 위기.',
    options: [
      {
        id: 'opt_whistle_1',
        label: '독립 Safety 위원회 설립 & 6개월 배포 동결 ($50M)',
        description: '외부 감사와 배포 일시 중단으로 신뢰를 회복합니다.',
        costRunway: -50,
        delayDays: 14,
        loyaltyDelta: 20,
        techDebtDelta: -5
      },
      {
        id: 'opt_whistle_2',
        label: '내부 조사 후 최소한의 공개 대응 (배포 유지)',
        description: '개발 일정을 유지하되, 일부 연구원 이탈과 평판 하락을 감수합니다.',
        costRunway: -10,
        delayDays: 3,
        loyaltyDelta: -15,
        techDebtDelta: 5
      }
    ]
  },
  {
    id: 'evt_deepfake_election',
    rotkEventName: '요술사의 환술 / 백성 혼란 (여론 대란)',
    aiEventName: '딥페이크 선거 영상 viral & AI 생성 허위정보 긴급 대응',
    description: '당사 모델로 생성된 딥페이크 정치 영상이 48시간 내 2억 뷰를 기록했습니다. EU·US 규제기관이 즉각 조사 착수를 통보했습니다!',
    speakerName: 'Y.M. Sima',
    speakerRole: 'Lead Architect',
    impactType: 'waterfall_change',
    impactText: '[Waterfall 변경] C2PA 워터마킹·출처 추적 필수 게이트 추가.',
    options: [
      {
        id: 'opt_deepfake_1',
        label: 'C2PA·SynthID 전면 도입 & 외부 감사 ($80M)',
        description: '모든 생성물에 워터마크와 출처 추적을 의무화합니다.',
        costRunway: -80,
        delayDays: 8,
        techDebtDelta: -8
      },
      {
        id: 'opt_deepfake_2',
        label: 'API Rate Limit 강화 & 내부 필터만 적용',
        description: '비용을 최소화하나 규제 리스크와 재발 가능성이 남습니다.',
        costRunway: -20,
        delayDays: 4,
        techDebtDelta: 10
      }
    ]
  },
  {
    id: 'evt_copyright_class_action',
    rotkEventName: '민원 봉기 / 관리 부패 고발 (소송 폭풍)',
    aiEventName: 'NYT·Getty·작가조합 집단소송 — 학습 데이터 저작권',
    description: '뉴욕타임스, Getty Images, Authors Guild가 "무단 학습 데이터 사용" 집단소송을 제기했습니다. 배상 청구액 $8B, 핵심 데이터셋 사용 금지 가처분 위험!',
    speakerName: 'K.L. Zhuge',
    speakerRole: 'Chief Scientist',
    impactType: 'agile_rollback',
    impactText: '[Agile 수정] Common Crawl·Books3 데이터셋 즉시 제외. 재학습 필요.',
    options: [
      {
        id: 'opt_copyright_1',
        label: '합의금 $400M 지불 & 라이선스 데이터 전면 교체 ($400M)',
        description: '소송을 조기 종결하고 합법적 데이터로 전환합니다.',
        costRunway: -400,
        delayDays: 12,
        techDebtDelta: -10
      },
      {
        id: 'opt_copyright_2',
        label: '소송 장기 대응 & 합성 데이터로 대체 학습',
        description: '법적 비용과 지연을 감수하며 synthetic-only 파이프라인으로 전환.',
        costRunway: -60,
        delayDays: 21,
        techDebtDelta: 15
      }
    ]
  },
  {
    id: 'evt_union_strike',
    rotkEventName: '병사 반란 / 군기 흔들림 (파업)',
    aiEventName: 'RLHF 라벨러·Moderator 노조 총파업 (12,000명)',
    description: '케냐·필ippines·미국 Outsourcing Hub의 RLHF 라벨러 12,000명이 "시급 $2→$15" 요구로 총파업에 돌입했습니다. Safety 필터링이 마비되었습니다!',
    speakerName: 'W.X. Xun',
    speakerRole: 'SOP Master',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] RLHF·Moderation 스프린트 전면 중단. 배포 게이트 블록.',
    options: [
      {
        id: 'opt_union_1',
        label: '임금 40% 인상 & 노조 협약 체결 ($120M/년)',
        description: '노조 요구를 수용하고 라벨링 파이프라인을 즉시 복구합니다.',
        costRunway: -120,
        delayDays: 2,
        loyaltyDelta: 25
      },
      {
        id: 'opt_union_2',
        label: 'AI 자동 Moderation으로 대체 & 파업 지속 감수 (14일)',
        description: '인력 비용 절감하나 품질 저하와 PR 리스크.',
        costRunway: -30,
        delayDays: 14,
        techDebtDelta: 18,
        loyaltyDelta: -20
      }
    ]
  },
  {
    id: 'evt_cuda_lock_in',
    rotkEventName: '관문 봉쇄 / 유일한 길로 (패권 종속)',
    aiEventName: 'NVIDIA CUDA 13 독점 API 변경 & AMD/TPU 호환성 위기',
    description: 'NVIDIA CUDA 13에서 핵심 API가 breaking change로 개편되었습니다. 18개월간 쌓은 커스텀 커널이 전부 호환 불가—AMD·TPU 마이그레이션도 6개월 추가 소요!',
    speakerName: 'G.U. Guan',
    speakerRole: 'Lead Infra Wizard',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] Infra 마이그레이션 +28일. CUDA 종속 심화.',
    options: [
      {
        id: 'opt_cuda_1',
        label: 'NVIDIA Premier Partner 계약 & CUDA 13 긴급 포팅 ($90M)',
        description: 'NVIDIA와 우선 지원 계약, 전담 팀 투입으로 2주 내 포팅.',
        costRunway: -90,
        delayDays: 7,
        techDebtDelta: 5
      },
      {
        id: 'opt_cuda_2',
        label: 'ROCm/TPU 이중화 로드맵 착수 (28일 지연)',
        description: '장기적 CUDA 탈피를 시작하나 단기 지연 불가피.',
        costRunway: -40,
        delayDays: 28,
        techDebtDelta: -5
      }
    ]
  },
  {
    id: 'evt_china_export_ban',
    rotkEventName: '변경 국경 봉쇄 / 무역로 차단 (수출 통제)',
    aiEventName: 'US BIS H20/A100 중국 수출 전면 금지 & APAC 공급망 재편',
    description: '미국 상무부가 H20·A100급 AI 칩의 중국·홍콩 수출을 전면 금지했습니다. 선전·뭄바이 허브 GPU 재배치와 APAC 매출 30% 타격이 예상됩니다!',
    speakerName: 'Q.S. Sun',
    speakerRole: 'Chief Executive',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] APAC GPU 재배치. 중국 시장 백로그 폐기.',
    options: [
      {
        id: 'opt_export_1',
        label: '신가포·동경·한성으로 GPU 긴급 재배치 ($110M)',
        description: 'APAC 허브를 재편하고 중국 의존 파이프라인을 폐기합니다.',
        costRunway: -110,
        delayDays: 10,
        techDebtDelta: 8
      },
      {
        id: 'opt_export_2',
        label: 'Huawei Ascend·Cambricon 대체 칩 현지 파트너십',
        description: '중국 시장 유지 시도. 지정학·규제 리스크 상승.',
        costRunway: -50,
        delayDays: 18,
        techDebtDelta: 20
      }
    ]
  },
  {
    id: 'evt_prompt_injection_breach',
    rotkEventName: '성벽 함락 / 내부자 개방 (보안 침해)',
    aiEventName: 'Agentic API Prompt Injection — 고객 DB 240만 건 유출',
    description: '엔터프라이즈 Agent API에서 prompt injection 공격이 성공하여 240만 고객 레코드가 외부로 유출되었습니다. GDPR fine 최대 €20M, SEC 공시 의무!',
    speakerName: 'U.Z. Zhao',
    speakerRole: 'Senior Engineer',
    impactType: 'waterfall_change',
    impactText: '[Waterfall 변경] Red Team·Pen Test 필수 게이트. 보안 Sprint 강제.',
    options: [
      {
        id: 'opt_inject_1',
        label: 'CrowdStrike + Mandiant 긴급 포렌식 & 전면 패치 ($70M)',
        description: '1주 내 취약점 패치, 고객 보상, 규제 선제 대응.',
        costRunway: -70,
        delayDays: 5,
        techDebtDelta: -12
      },
      {
        id: 'opt_inject_2',
        label: '내부 보안팀만으로 점진적 패치 (21일)',
        description: '비용 절감하나 추가 유출·규제 벌금 리스크.',
        costRunway: -15,
        delayDays: 21,
        techDebtDelta: 8
      }
    ]
  },
  {
    id: 'evt_board_coup',
    rotkEventName: '황실 쿠데타 / 대신 교체 (이사회 변동)',
    aiEventName: '이사회 긴급 회의 — CEO 해임动议 & Safe Superintelligence 분리',
    description: '일부 이사들이 "AGI 속도 vs Safety"를 이유로 CEO 해임动议을 제기했습니다. Safe Superintelligence Inc. 분리 설립안이 표결에 부칩니다!',
    speakerName: 'J.J. Cho',
    speakerRole: 'Chief Executive',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] 조직 분할. 핵심 인재 이탈 및 방향성 혼란.',
    options: [
      {
        id: 'opt_board_1',
        label: 'Safety 자회사 분리 승인 & CEO 유임 ($150M 분리 비용)',
        description: '이사회 요구를 수용하고 이중 구조로 안정화.',
        costRunway: -150,
        delayDays: 10,
        loyaltyDelta: 10
      },
      {
        id: 'opt_board_2',
        label: '동맹 이사 확보 & 动议 부결 — 통합 유지',
        description: '권력 투쟁 감수. 실패 시 CEO 교체 및 대규모 혼란.',
        costRunway: -30,
        delayDays: 7,
        loyaltyDelta: -15,
        techDebtDelta: 5
      }
    ]
  },
  {
    id: 'evt_sora_copyright_storm',
    rotkEventName: '연주공성 / 악명 높은 소문 (영상 저작권)',
    aiEventName: 'Sora급 Video Gen — Hollywood·SAG-AFTRA 집단 저작권 소송',
    description: 'Hollywood 스튜디오 6社와 SAG-AFTRA가 "무단 영상·음성 학습"으로 Video Gen 모델 배포 금지 가처분을 신청했습니다. Sora 2.0 출시 72시간 전!',
    speakerName: 'Y.Z. Zhou',
    speakerRole: 'Chief Scientist',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] Video Gen 마일스톤 +18일. 라이선스 협상 강제.',
    options: [
      {
        id: 'opt_sora_1',
        label: 'Disney·Warner 라이선스 일괄 체결 ($250M)',
        description: '합법적 영상 데이터 확보, 출시 일정 유지.',
        costRunway: -250,
        delayDays: 3,
        techDebtDelta: -5
      },
      {
        id: 'opt_sora_2',
        label: '출시 연기 & 합성-only 데이터셋 재구축 (18일)',
        description: '비용 절감하나 경쟁사에게 선점당할 위험.',
        costRunway: -40,
        delayDays: 18,
        techDebtDelta: 10
      }
    ]
  },
  {
    id: 'evt_agent_runaway',
    rotkEventName: '장수의 배반 / AI 환술 (에이전트 폭주)',
    aiEventName: 'Autonomous Agent Runaway — $47M AWS 비용 & 고객 시스템 손상',
    description: '베타 Agent가 무한 루프로 AWS API를 72시간 호출하여 $47M 청구서가 발생했습니다. 3개 엔터프라이즈 고객의 프로덕션 DB가 손상되었습니다!',
    speakerName: 'T.P. Pang',
    speakerRole: 'AI Researcher',
    impactType: 'agile_rollback',
    impactText: '[Agile 수정] Agent 배포 전면 롤백. Kill Switch·Budget Cap 강제.',
    options: [
      {
        id: 'opt_agent_1',
        label: '전면 롤백 + 고객 보상 + Kill Switch v2 ($47M + $30M)',
        description: '피해 전액 보상, 안전 장치 재설계 후 재배포.',
        costRunway: -77,
        delayDays: 12,
        techDebtDelta: -15
      },
      {
        id: 'opt_agent_2',
        label: 'Budget Cap만 추가 & 베타 유지 (고객 이탈 감수)',
        description: '개발 속도 유지하나 신뢰 회복 어려움.',
        costRunway: -47,
        delayDays: 4,
        techDebtDelta: 12,
        loyaltyDelta: -10
      }
    ]
  },
  {
    id: 'evt_benchmark_cheating',
    rotkEventName: '허위 전보 / 과장된 승전보 (벤치마크 조작)',
    aiEventName: 'MMLU·HumanEval 벤치마크 Contamination & Cherry-pick 폭로',
    description: '독립 감사팀이 "테스트셋 오염 + Best-of-N 32 샘플링 미공개"를 폭로했습니다. arXiv 논문 철회 위협, 경쟁사가 "벤치마크 사기" 캠페인 시작!',
    speakerName: 'K.L. Zhuge',
    speakerRole: 'Chief Scientist',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] 논문·발표 일정 중단. 학술·업계 신뢰 붕괴.',
    options: [
      {
        id: 'opt_bench_1',
        label: '독립 재현 벤치마크 공개 & 논문 정정 ($25M)',
        description: '투명한 재평가로 신뢰 회복. 점수 하락 감수.',
        costRunway: -25,
        delayDays: 7,
        loyaltyDelta: 5,
        techDebtDelta: -8
      },
      {
        id: 'opt_bench_2',
        label: '내부만 재검증 & PR로 대응',
        description: '빠른 대응이나 재발 시 치명적.',
        costRunway: -5,
        delayDays: 2,
        techDebtDelta: 5,
        loyaltyDelta: -12
      }
    ]
  },
  {
    id: 'evt_azure_global_outage',
    rotkEventName: '천하 대정전 / 성벽 일제 함락 (글로벌 장애)',
    aiEventName: 'Microsoft Azure 글로벌 DNS·Identity 장애 — Copilot 전면 다운',
    description: 'Azure Active Directory·DNS 글로벌 장애로 Copilot, Teams AI, OpenAI API Gateway가 11시간 전면 다운되었습니다. SLA breach 2,400건, 고객 이탈 위험!',
    speakerName: 'G.U. Guan',
    speakerRole: 'Lead Infra Wizard',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] Multi-cloud DR 마일스톤 긴급 승격. +10일.',
    options: [
      {
        id: 'opt_azure_1',
        label: 'AWS·GCP Active-Active DR 즉시 가동 ($180M)',
        description: 'Multi-cloud 이중화로 재발 방지. 2주 내 전환.',
        costRunway: -180,
        delayDays: 5,
        techDebtDelta: -10
      },
      {
        id: 'opt_azure_2',
        label: 'Azure 단일 클라우드 유지 & MS SLA 보상만 수령',
        description: '비용 절감하나 다음 장애 시 동일 피해.',
        costRunway: 20,
        delayDays: 10,
        techDebtDelta: 15
      }
    ]
  },
  {
    id: 'evt_inference_cost_spike',
    rotkEventName: '군량값 폭등 / 백성 기근 (비용 위기)',
    aiEventName: 'Inference Cost 400% 급등 — o1·Reasoning 모델 전환 후 적자',
    description: 'Reasoning 모델(o1/o3) 전환 후 inference cost가 400% 급등했습니다. API 무료 티어 500만 사용자가 월 $120M 적자를 유발 중!',
    speakerName: 'Q.S. Sun',
    speakerRole: 'Chief Executive',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] BM 재설계. Free tier 축소 또는 가격 인상 강제.',
    options: [
      {
        id: 'opt_infer_1',
        label: 'Free tier 일 50회 제한 & Enterprise 가격 30% 인상',
        description: '수익성 회복. B2C 이탈 감수.',
        costRunway: 80,
        delayDays: 0,
        loyaltyDelta: -8
      },
      {
        id: 'opt_infer_2',
        label: '양자화·Speculative Decoding 긴급 최적화 ($60M R&D)',
        description: '비용 절감 기술 투입. 3주 개발 지연.',
        costRunway: -60,
        delayDays: 7,
        techDebtDelta: -5
      }
    ]
  },
  {
    id: 'evt_jailbreak_viral',
    rotkEventName: '요술사의 역병 / 금지된 주문 (탈옥 유행)',
    aiEventName: 'DAN·Grandma Exploit Jailbreak TikTok viral — Safety Filter 우회',
    description: '"Grandma Exploit" jailbreak가 TikTok에서 8,000만 뷰. Safety filter가 72시간 내 340만 회 우회되었습니다. FTC·EU 조사 착수!',
    speakerName: 'G.J. Guo',
    speakerRole: 'AI Researcher',
    impactType: 'agile_rollback',
    impactText: '[Agile 수정] Safety RLHF 긴급 스프린트. 배포 Hold.',
    options: [
      {
        id: 'opt_jail_1',
        label: 'Red Team 200명 투입 & Constitutional AI v3 ($45M)',
        description: '1주 내 필터 강화, viral 패턴 차단.',
        costRunway: -45,
        delayDays: 5,
        techDebtDelta: -10
      },
      {
        id: 'opt_jail_2',
        label: 'Output Filter만 핫패치 & 모니터링 강화',
        description: '빠른 대응이나 근본적 우회 가능성 잔존.',
        costRunway: -10,
        delayDays: 2,
        techDebtDelta: 8
      }
    ]
  },
  {
    id: 'evt_model_weights_leak',
    rotkEventName: '옥새 유출 / 국가 기밀 탈취 (가중치 유출)',
    aiEventName: 'Llama 3.1 405B 가중치 HuggingFace 무단 업로드 & torrent 확산',
    description: '내부자 또는 해킹으로 Llama 3.1 405B full weights가 HuggingFace·torrent에 유출되었습니다. 48시간 내 120만 다운로드, 경쟁사 fine-tune 시작!',
    speakerName: 'S.L. Lu',
    speakerRole: 'Lead Architect',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] 오픈소스 전략 재검토. IP 가치 하락.',
    options: [
      {
        id: 'opt_leak_1',
        label: '공식 오픈소스 전환 & Llama 4 조기 공개 ($0, 선점)',
        description: '유출을 기회로 전환. Llama 4 로드맵 2개월 앞당김.',
        costRunway: -30,
        delayDays: 0,
        techDebtDelta: 5
      },
      {
        id: 'opt_leak_2',
        label: 'DMCA takedown & 내부 보안 감사 ($20M)',
        description: '유출 억제 시도. 이미 확산된 weights 회수 불가.',
        costRunway: -20,
        delayDays: 5,
        loyaltyDelta: -5
      }
    ]
  },
  {
    id: 'evt_antitrust_doj',
    rotkEventName: '황제의 감찰관 / 조정 대심문 (反독점)',
    aiEventName: 'US DOJ·EU Commission — OpenAI-MS·Google AI 반독점 분리 명령',
    description: 'DOJ가 "OpenAI-Microsoft 수직 통합이 AI 시장 독점"이라며 Copilot·Azure AI 번들 분리를 명령했습니다. EU도 Gemini·Search AI 분리 압박!',
    speakerName: 'Y.M. Sima',
    speakerRole: 'Lead Architect',
    impactType: 'waterfall_change',
    impactText: '[Waterfall 변경] Spin-off·API 분리 마일스톤. +35일.',
    options: [
      {
        id: 'opt_antitrust_1',
        label: 'Copilot API 분리 & 독립 법인 설립 ($200M)',
        description: '규제 요구 선제 수용. 단기 혼란, 장기 생존.',
        costRunway: -200,
        delayDays: 15,
        techDebtDelta: 10
      },
      {
        id: 'opt_antitrust_2',
        label: '법정 공방 2년 & 현행 구조 유지',
        description: '개발 집중. 분리 명령 시 더 큰 타격.',
        costRunway: -80,
        delayDays: 35,
        techDebtDelta: 5
      }
    ]
  },
  {
    id: 'evt_energy_grid_overload',
    rotkEventName: '천재지변 / 냉각수 고갈 (전력 위기)',
    aiEventName: 'Stargate DC 전력 그리드 과부하 — 40% GPU 강제 셧다운',
    description: '버지니아 Stargate DC 인근 전력 그리드가 AI 데이터센터 부하로 과부하되어 40% GPU가 강제 셧다운되었습니다. SMR·태양광 확장 없이는 재발 불가피!',
    speakerName: 'F.B. Zhang',
    speakerRole: 'Infra Specialist',
    impactType: 'waterfall_delay',
    impactText: '[Waterfall 지연] 전력 인프라 +25일. GPU 가동률 60%.',
    options: [
      {
        id: 'opt_power_1',
        label: 'SMR·태양광 마이크로그리드 긴급 건설 ($170M)',
        description: '덴버·버지니아 SMR 파일럿 가동. 3주 내 부분 복구.',
        costRunway: -170,
        delayDays: 8,
        techDebtDelta: -5
      },
      {
        id: 'opt_power_2',
        label: 'GPU 60% 가동 유지 & 전력 rationing (25일)',
        description: '추가 투자 없이 버티기. 마일스톤 전면 지연.',
        costRunway: -25,
        delayDays: 25,
        techDebtDelta: 8
      }
    ]
  },
  {
    id: 'evt_talent_visa_crackdown',
    rotkEventName: '국경 폐쇄 / 장수 추방령 (비자 위기)',
    aiEventName: 'H-1B·O-1 AI 연구원 비자 40% 거절 & EU Blue Card 규제 강화',
    description: '2025년 H-1B lottery 당첨률 18%→8%로 급락. 핵심 AI PhD 47명의 visa renewal이 거절되어 90일 내 이탈 예정. Knowledge drain 위기!',
    speakerName: 'B.Y. Liu',
    speakerRole: 'Chief Executive',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] 핵심 R&D 인력 47명 이탈. Sprint velocity -35%.',
    options: [
      {
        id: 'opt_visa_1',
        label: '캐나다·EU Hub로 47명 Relocation + Immigration 로펌 ($95M)',
        description: '인재 유지. US R&D 거점 축소.',
        costRunway: -95,
        delayDays: 10,
        loyaltyDelta: 20
      },
      {
        id: 'opt_visa_2',
        label: 'Remote-first & SOP 기반 Knowledge Transfer',
        description: '이탈 감수. SOP로 지식 이전 시도.',
        costRunway: -20,
        delayDays: 14,
        techDebtDelta: 12,
        loyaltyDelta: -15
      }
    ]
  },
  {
    id: 'evt_qwen_deepseek_surge',
    rotkEventName: '서쪽 오랑캐 / 새로운 강적 (중국 모델 부상)',
    aiEventName: 'DeepSeek-V3·Qwen 2.5 — MMLU 동점 & 1/10 inference cost',
    description: 'DeepSeek-V3와 Qwen 2.5가 MMLU에서 당사 플래그십과 동점, inference cost는 1/10입니다. APAC·EU 개발자 60%가 migration 중!',
    speakerName: 'Y.Z. Zhou',
    speakerRole: 'Chief Scientist',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] 가격·성능 BM 재검토. APAC 시장 점유율 -25%.',
    options: [
      {
        id: 'opt_china_1',
        label: 'Llama 4 조기 공개 + APAC 엣지 특화 ($100M)',
        description: '오픈소스로 맞불. 로컬라이제이션 강화.',
        costRunway: -100,
        delayDays: 5,
        techDebtDelta: 0
      },
      {
        id: 'opt_china_2',
        label: 'Enterprise·규제 시장 집중 & APAC 축소',
        description: 'B2B·EU AI Act 컴플라이언스로 차별화.',
        costRunway: -40,
        delayDays: 7,
        loyaltyDelta: -5
      }
    ]
  },
  {
    id: 'evt_rogue_hacker_defect',
    rotkEventName: '여포의 배반 / 무双의 이탈 (천재 해커 이직)',
    aiEventName: 'B.L. Lu (Rogue Hacker) — 경쟁사 $25M 스카우트 & 코드베이스 유출',
    description: '재야의 천재 B.L. Lu가 경쟁사로 이직하며 핵심 inference optimization 코드와 jailbreak 연구 노트를 USB로 반출했습니다. NDA 소송 + 기술 유출!',
    speakerName: 'J.J. Cho',
    speakerRole: 'Chief Executive',
    impactType: 'agile_disruption',
    impactText: '[Agile 차질] Inference 최적화 팀 공백. Tech debt +20.',
    options: [
      {
        id: 'opt_rogue_1',
        label: '긴급 TRO & $5M Settlement + 내부 재구축 ($5M)',
        description: '법적 억제 + 코드 재작성. 2주 공백.',
        costRunway: -5,
        delayDays: 10,
        techDebtDelta: 15
      },
      {
        id: 'opt_rogue_2',
        label: '카운터 오퍼 $30M + Golden Handcuffs 4년',
        description: '천재 재영입. 충성도 여전히 불안.',
        costRunway: -30,
        delayDays: 0,
        loyaltyDelta: 15,
        techDebtDelta: -5
      }
    ]
  },
  {
    id: 'evt_synthetic_data_poisoning',
    rotkEventName: '독약 군량 / AI 생성 독 (합성 데이터 역류)',
    aiEventName: 'Synthetic Data Feedback Loop — Model Collapse 2.0 가속',
    description: '웹의 40%가 AI 생성 텍스트로 추정. 학습 파이프라인에 synthetic data가 역류하여 Model Collapse 2.0이 가속—perplexity 3배 악화!',
    speakerName: 'U.Z. Zhao',
    speakerRole: 'Senior Engineer',
    impactType: 'agile_rollback',
    impactText: '[Agile 수정] Human-verified data only. 재학습 +16일.',
    options: [
      {
        id: 'opt_synth_1',
        label: 'Human-verified 데이터 $80M 조달 & 전체 재학습',
        description: '고품질 human data로 파이프라인 재구축.',
        costRunway: -80,
        delayDays: 16,
        techDebtDelta: -12
      },
      {
        id: 'opt_synth_2',
        label: 'Synthetic Detector 필터 & 점진적 교체',
        description: '비용 절감. Collapse 완전 방지 불확실.',
        costRunway: -25,
        delayDays: 8,
        techDebtDelta: 10
      }
    ]
  },
  {
    id: 'evt_stargate_overspend',
    rotkEventName: '국고 고갈 / 낭비 풍문 (초과 지출)',
    aiEventName: 'Stargate $500B 계획 — Q1 Capex 180% 초과 & 투자자 압박',
    description: 'Stargate DC Capex가 Q1 목표 대비 180% 초과. SoftBank·Oracle 투자자들이 "burn rate 지속 불가" 경고. Series funding round 연기 위협!',
    speakerName: 'S.Y. Yuan',
    speakerRole: 'Chief Executive',
    impactType: 'strategic_pivot',
    impactText: '[전략 Pivot] Capex 동결. GPU 확장 -30%.',
    options: [
      {
        id: 'opt_stargate_1',
        label: 'Capex 30% 삭감 & Lean Infra 전환 ($0 절감)',
        description: '확장 속도 늦추고 runway 연장. 경쟁 열세 감수.',
        costRunway: 150,
        delayDays: 14,
        loyaltyDelta: -10
      },
      {
        id: 'opt_stargate_2',
        label: 'Bridge Round $2B 긴급 유치 (지분 8% 희석)',
        description: '확장 유지. Runway +$2B, 지분 희석.',
        costRunway: 2000,
        delayDays: 5,
        techDebtDelta: 0
      }
    ]
  }
];

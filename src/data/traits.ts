import { OfficerTrait } from '../types/game';

export const OFFICER_TRAITS: Record<string, OfficerTrait> = {
  prompt_whisperer: {
    id: 'prompt_whisperer',
    name: 'Prompt Whisperer',
    description: '프롬프트 및 RLHF 파인튜닝의 대가입니다.',
    effectText: '파인튜닝/추론 과제 생산성 +20%'
  },
  infra_wizard: {
    id: 'infra_wizard',
    name: 'Infrastructure Wizard',
    description: '수만 장 GPU 클러스터 분산 환경을 완벽하게 제어합니다.',
    effectText: 'GPU 다운타임 발생율 -25%, 인프라 과제 속도 +25%'
  },
  sop_master: {
    id: 'sop_master',
    name: 'SOP Master',
    description: '체계적인 문서화 및 표준 운영 절차 수립의 달인입니다.',
    effectText: '신규 외부 인력 온보딩 기간 1스프린트 단축'
  },
  gpu_hoarder: {
    id: 'gpu_hoarder',
    name: 'GPU Hoarder',
    description: '엔비디아 서플라이 체인을 뚫어내는 수급의 신입니다.',
    effectText: 'H100/Blackwell GPU 수급 요구치 -15%'
  },
  quantization_genius: {
    id: 'quantization_genius',
    name: 'Quantization Genius',
    description: 'FP16 모델을 INT4/INT8로 경량화하는 천재 연구원입니다.',
    effectText: '모델 메모리/추론 비용 -30%'
  },
  agent_architect: {
    id: 'agent_architect',
    name: 'Agent Architect',
    description: 'Multi-agent 및 자율 실행 도구 설계의 권위자입니다.',
    effectText: '에이전트 통합 과제 수행 포인트 +30%'
  },
  compliance_shield: {
    id: 'compliance_shield',
    name: 'Compliance Shield',
    description: 'EU AI Act 및 글로벌 AI 안전 규제 준수 검사의 방패입니다.',
    effectText: '보안/규제 감사 통과율 +35%'
  },
  legacy_hacker: {
    id: 'legacy_hacker',
    name: 'Legacy Hacker',
    description: 'SAP, Oracle 등 수십년 된 기업 ERP/DB를 즉시 연결합니다.',
    effectText: '레거시 연동 과제 병목 해소'
  },
  rlhf_alchemist: {
    id: 'rlhf_alchemist',
    name: 'RLHF Alchemist',
    description: '인간 피드백 강화학습을 통해 환각을 획기적으로 낮춥니다.',
    effectText: '모델 환각(Hallucination) 감소 및 SLA +5%'
  },
  agile_evangelist: {
    id: 'agile_evangelist',
    name: 'Agile Evangelist',
    description: '스프린트 백로그 소진을 주도하고 팀원 사기를 북돋웁니다.',
    effectText: '팀원 스프린트 번아웃 확률 -20%'
  },
  workaholic: {
    id: 'workaholic',
    name: 'Workaholic',
    description: '밤낮없이 코딩에 매진하는 초인적 야근가입니다.',
    effectText: '개인 생산성 +25%'
  },
  data_cleanser: {
    id: 'data_cleanser',
    name: 'Data Cleanser',
    description: '오염된 학습 데이터 및 Model Collapse를 원천 차단합니다.',
    effectText: '데이터 오염 이벤트 자동 정제'
  },
  cost_cutter: {
    id: 'cost_cutter',
    name: 'Cost Cutter',
    description: '클라우드 인프라 파이프라인 비용을 극한으로 절감합니다.',
    effectText: '일일 Runway 런웨이 소모액 -12%'
  },
  networking_master: {
    id: 'networking_master',
    name: 'Networking Master',
    description: 'InfiniBand & RoCE 네트워크 패킷 병목을 신속하게 정밀 타격합니다.',
    effectText: '분산 학습 파이프라인 속도 +20%'
  },
  talent_magnet: {
    id: 'talent_magnet',
    name: 'Talent Magnet',
    description: '글로벌 최고 AI 연구자들을 끌어들이는 카리스마가 있습니다.',
    effectText: '스카우트 성공률 +30%'
  }
};

import { Officer, FactionId, OfficerRole } from '../types/game';

/** Derive ROTK-style officer attributes from core stats */
export function deriveOfficerAttributes(stats: Officer['stats'], loyalty: number): Pick<
  Officer,
  'charm' | 'intelligence' | 'warAbility' | 'domesticAbility' | 'fame'
> {
  return {
    charm: stats.orgComm,
    intelligence: Math.round((stats.architecture + stats.promptFineTuning) / 2),
    warAbility: stats.infraCompute,
    domesticAbility: stats.sopDocs,
    fame: Math.round(loyalty * 0.4 + (stats.architecture + stats.promptFineTuning + stats.infraCompute) / 3 * 0.6)
  };
}

// Key ROTK 10 Mapped Officers with explicit high stats and stories
const KEY_OFFICERS: Omit<
  Officer,
  'energy' | 'burnout' | 'onboardingPenaltySprints' | 'currentTaskId' | 'cityId' | 'fame' | 'charm' | 'intelligence' | 'warAbility' | 'domesticAbility'
>[] = [
  {
    id: 'off_001',
    rotkOriginalName: '조조 (Cao Cao)',
    name: 'J.J. Cho (Chief Executive)',
    role: 'Chief Executive',
    factionId: 'openai_ms',
    stats: { architecture: 96, promptFineTuning: 88, infraCompute: 92, sopDocs: 95, orgComm: 98 },
    traits: ['talent_magnet', 'cost_cutter', 'gpu_hoarder'],
    salary: 85,
    loyalty: 100,
    avatarBg: '#3b82f6',
    bio: 'OpenAI-MS 패권 진영의 총괄 C-Suite. 압도적 자본력과 냉철한 판단력으로 Blackwell GPU 클러스터를 선점하고 프론티어 AI 생태계를 지배합니다.'
  },
  {
    id: 'off_002',
    rotkOriginalName: '제갈량 (Zhuge Liang)',
    name: 'K.L. Zhuge (Chief Scientist)',
    role: 'Chief Scientist',
    factionId: 'google_anthropic',
    stats: { architecture: 100, promptFineTuning: 99, infraCompute: 95, sopDocs: 98, orgComm: 96 },
    traits: ['prompt_whisperer', 'agent_architect', 'rlhf_alchemist'],
    salary: 95,
    loyalty: 100,
    avatarBg: '#10b981',
    bio: 'Google-Anthropic 연합의 수석 과학자. Transformer 및 Multi-agent 아키텍처의 거장이자 차세대 프론티어 AI의 정신적 지주입니다.'
  },
  {
    id: 'off_003',
    rotkOriginalName: '관우 (Guan Yu)',
    name: 'G.U. Guan (Lead Infra Wizard)',
    role: 'Infra Wizard',
    factionId: 'google_anthropic',
    stats: { architecture: 85, promptFineTuning: 78, infraCompute: 98, sopDocs: 80, orgComm: 90 },
    traits: ['infra_wizard', 'networking_master', 'workaholic'],
    salary: 70,
    loyalty: 98,
    avatarBg: '#10b981',
    bio: '십만 장 클러스터 인프라의 최고 수호자. 무수한 파이프라인 다운타임을 불굴의 결기로 막아내며 대의를 지킵니다.'
  },
  {
    id: 'off_004',
    rotkOriginalName: '장비 (Zhang Fei)',
    name: 'F.B. Zhang (Infra Specialist)',
    role: 'Senior Engineer',
    factionId: 'google_anthropic',
    stats: { architecture: 72, promptFineTuning: 65, infraCompute: 94, sopDocs: 55, orgComm: 78 },
    traits: ['workaholic', 'infra_wizard'],
    salary: 58,
    loyalty: 95,
    avatarBg: '#10b981',
    bio: 'InfiniBand 패킷 병목이 터지면 그 즉시 밤샘 작업으로 해결하는 용맹한 인프라 엔지니어입니다.'
  },
  {
    id: 'off_005',
    rotkOriginalName: '유비 (Liu Bei)',
    name: 'B.Y. Liu (Chief Executive)',
    role: 'Chief Executive',
    factionId: 'google_anthropic',
    stats: { architecture: 80, promptFineTuning: 75, infraCompute: 78, sopDocs: 88, orgComm: 100 },
    traits: ['talent_magnet', 'agile_evangelist'],
    salary: 80,
    loyalty: 100,
    avatarBg: '#10b981',
    bio: '개발자들의 마음을 사로잡는 덕망 높은 CEO. 인재를 진심으로 우대하여 강력한 최고 연구진을 집결시켰습니다.'
  },
  {
    id: 'off_006',
    rotkOriginalName: '손권 (Sun Quan)',
    name: 'Q.S. Sun (Chief Executive)',
    role: 'Chief Executive',
    factionId: 'meta_llama',
    stats: { architecture: 88, promptFineTuning: 82, infraCompute: 90, sopDocs: 85, orgComm: 92 },
    traits: ['quantization_genius', 'cost_cutter'],
    salary: 78,
    loyalty: 100,
    avatarBg: '#8b5cf6',
    bio: 'Meta Llama 오픈소스 맹주의 지도자. 무료 모델 공개라는 대담한 적벽대전 카드 전략으로 폐쇄형 빅테크들을 위협합니다.'
  },
  {
    id: 'off_007',
    rotkOriginalName: '주유 (Zhou Yu)',
    name: 'Y.Z. Zhou (Chief Scientist)',
    role: 'Chief Scientist',
    factionId: 'meta_llama',
    stats: { architecture: 97, promptFineTuning: 96, infraCompute: 91, sopDocs: 90, orgComm: 94 },
    traits: ['quantization_genius', 'prompt_whisperer', 'agent_architect'],
    salary: 90,
    loyalty: 98,
    avatarBg: '#8b5cf6',
    bio: 'Llama 오픈소스 대전의 전략적 총지휘관. 완벽에 가까운 모델 경량화와 파인튜닝으로 세계를 놀라게 합니다.'
  },
  {
    id: 'off_008',
    rotkOriginalName: '사마의 (Sima Yi)',
    name: 'Y.M. Sima (Lead Architect)',
    role: 'Lead Architect',
    factionId: 'openai_ms',
    stats: { architecture: 99, promptFineTuning: 92, infraCompute: 95, sopDocs: 94, orgComm: 90 },
    traits: ['agent_architect', 'compliance_shield', 'legacy_hacker'],
    salary: 88,
    loyalty: 92,
    avatarBg: '#3b82f6',
    bio: '치밀함과 장기적 안목을 갖춘 아키텍처 거두. 엔터프라이즈 레거시와 Agentic AI를 주도적으로 결합시킵니다.'
  },
  {
    id: 'off_009',
    rotkOriginalName: '순욱 (Xun Yu)',
    name: 'W.X. Xun (SOP Master)',
    role: 'Senior Engineer',
    factionId: 'openai_ms',
    stats: { architecture: 91, promptFineTuning: 85, infraCompute: 84, sopDocs: 99, orgComm: 95 },
    traits: ['sop_master', 'agile_evangelist'],
    salary: 68,
    loyalty: 96,
    avatarBg: '#3b82f6',
    bio: '조직 프로세스 및 SOP 표준화의 정점. 외부 수십 명의 인력이 온보딩되어도 하루 만에 적응시키는 관리의 귀재입니다.'
  },
  {
    id: 'off_010',
    rotkOriginalName: '여포 (Lu Bu)',
    name: 'B.L. Lu (Rogue Hacker)',
    role: 'AI Researcher',
    factionId: null, // Free Agent
    stats: { architecture: 95, promptFineTuning: 98, infraCompute: 90, sopDocs: 20, orgComm: 30 },
    traits: ['workaholic', 'prompt_whisperer'],
    salary: 110,
    loyalty: 40,
    avatarBg: '#ef4444',
    bio: '천재적인 개인 코딩 능력을 가졌으나 충성도가 낮고 조직 적응력이 극히 떨어지는 고독한 늑대 개발자입니다.'
  },
  {
    id: 'off_011',
    rotkOriginalName: '원소 (Yuan Shao)',
    name: 'S.Y. Yuan (Chief Executive)',
    role: 'Chief Executive',
    factionId: 'niche_startups',
    stats: { architecture: 75, promptFineTuning: 70, infraCompute: 82, sopDocs: 65, orgComm: 80 },
    traits: ['gpu_hoarder'],
    salary: 75,
    loyalty: 100,
    avatarBg: '#f59e0b',
    bio: '초기 대규모 VC 자본을 유치했으나 결단력 부족으로 세력 간 경쟁에서 뒤처질 위기에 처한 스타트업 의장입니다.'
  },
  {
    id: 'off_012',
    rotkOriginalName: '조운 (Zhao Yun)',
    name: 'U.Z. Zhao (Senior Engineer)',
    role: 'Senior Engineer',
    factionId: 'google_anthropic',
    stats: { architecture: 90, promptFineTuning: 88, infraCompute: 93, sopDocs: 89, orgComm: 92 },
    traits: ['workaholic', 'compliance_shield', 'data_cleanser'],
    salary: 72,
    loyalty: 98,
    avatarBg: '#10b981',
    bio: '단 한 번의 버그나 데이터 오염도 허용하지 않고 홀로 완벽하게 과제를 완수해 내는 전천후 해결사입니다.'
  },
  {
    id: 'off_013',
    rotkOriginalName: '곽가 (Guo Jia)',
    name: 'G.J. Guo (AI Researcher)',
    role: 'AI Researcher',
    factionId: 'openai_ms',
    stats: { architecture: 96, promptFineTuning: 97, infraCompute: 80, sopDocs: 72, orgComm: 82 },
    traits: ['prompt_whisperer', 'rlhf_alchemist'],
    salary: 82,
    loyalty: 95,
    avatarBg: '#3b82f6',
    bio: '요절의 비운이 서린 비상한 아이디어의 소유자. 새로운 Post-training 알고리즘으로 모델 성능을 폭발시킵니다.'
  },
  {
    id: 'off_014',
    rotkOriginalName: '육손 (Lu Xun)',
    name: 'S.L. Lu (Lead Architect)',
    role: 'Lead Architect',
    factionId: 'meta_llama',
    stats: { architecture: 94, promptFineTuning: 91, infraCompute: 88, sopDocs: 92, orgComm: 90 },
    traits: ['agent_architect', 'quantization_genius'],
    salary: 78,
    loyalty: 97,
    avatarBg: '#8b5cf6',
    bio: '젊은 나이에 Llama 최적화 아키텍처를総지휘하며 이릉 대전급 화력으로 경쟁사를 제압한 신예 천재입니다.'
  },
  {
    id: 'off_015',
    rotkOriginalName: '방통 (Pang Tong)',
    name: 'T.P. Pang (AI Researcher)',
    role: 'AI Researcher',
    factionId: 'google_anthropic',
    stats: { architecture: 98, promptFineTuning: 95, infraCompute: 82, sopDocs: 75, orgComm: 80 },
    traits: ['agent_architect', 'prompt_whisperer'],
    salary: 80,
    loyalty: 93,
    avatarBg: '#10b981',
    bio: '복룡 제갈량과 겨루는 봉추 선생. 멀티 모달 자율 에이전트 연환계를 설계한 독창적 기재입니다.'
  }
];

// Surname and Name components for generating 650 full ROTK 10 officers
const SURNAMES = [
  'Cao', 'Zhuge', 'Guan', 'Zhang', 'Liu', 'Sun', 'Zhou', 'Sima', 'Xun', 'Lu',
  'Yuan', 'Zhao', 'Guo', 'Pang', 'Jia', 'Deng', 'Zhong', 'Huang', 'Ma', 'Gan',
  'Ling', 'Cheng', 'Han', 'Xu', 'Xiahou', 'Yue', 'Wen', 'Yan', 'Gao', 'Cai',
  'Bao', 'Dong', 'Li', 'Wang', 'Chen', 'Yang', 'Wu', 'Xing', 'Shen', 'Feng'
];

const GIVEN_NAMES = [
  'Ren', 'Hong', 'Jia', 'Xu', 'Sheng', 'Su', 'Tong', 'Xun', 'Yu', 'Zhi',
  'Qian', 'Ba', 'Chao', 'Zhong', 'Ai', 'Hui', 'Jing', 'Dan', 'Wei', 'Ce',
  'Quan', 'Xiu', 'Ji', 'Lian', 'Dao', 'Xian', 'Mao', 'Xing', 'Liao', 'Yun'
];

const ROLES: OfficerRole[] = [
  'Lead Architect',
  'Infra Wizard',
  'Senior Engineer',
  'AI Researcher',
  'Junior PM'
];

const FACTIONS: (FactionId | null)[] = [
  'openai_ms',
  'google_anthropic',
  'meta_llama',
  'niche_startups',
  null
];

const ALL_TRAIT_KEYS = [
  'prompt_whisperer', 'infra_wizard', 'sop_master', 'gpu_hoarder',
  'quantization_genius', 'agent_architect', 'compliance_shield', 'legacy_hacker',
  'rlhf_alchemist', 'agile_evangelist', 'workaholic', 'data_cleanser',
  'cost_cutter', 'networking_master', 'talent_magnet'
];

const AVATAR_COLORS = [
  '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#64748b'
];

// Seeded Pseudo Random Generator for reproducibility
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

export function generate650Officers(): Record<string, Officer> {
  const officersMap: Record<string, Officer> = {};

  // 1. Add key officers first
  KEY_OFFICERS.forEach(o => {
    const derived = deriveOfficerAttributes(o.stats, o.loyalty);
    officersMap[o.id] = {
      ...o,
      ...derived,
      cityId: null,
      energy: 100,
      burnout: false,
      onboardingPenaltySprints: 0,
      currentTaskId: null
    };
  });

  // 2. Generate remaining up to exactly 650 officers
  let seed = 1001;
  const targetTotal = 650;
  const startIndex = KEY_OFFICERS.length + 1;

  for (let i = startIndex; i <= targetTotal; i++) {
    const id = `off_${String(i).padStart(3, '0')}`;
    const surnameIndex = Math.floor(seededRandom(seed++) * SURNAMES.length);
    const givenNameIndex = Math.floor(seededRandom(seed++) * GIVEN_NAMES.length);
    const surname = SURNAMES[surnameIndex];
    const givenName = GIVEN_NAMES[givenNameIndex];
    const rotkName = `${surname} ${givenName} (${i}장)`;

    const role = ROLES[Math.floor(seededRandom(seed++) * ROLES.length)];
    const factionId = FACTIONS[Math.floor(seededRandom(seed++) * FACTIONS.length)];

    // Stats distribution
    const arch = Math.floor(40 + seededRandom(seed++) * 55);
    const prompt = Math.floor(40 + seededRandom(seed++) * 55);
    const infra = Math.floor(40 + seededRandom(seed++) * 55);
    const sop = Math.floor(40 + seededRandom(seed++) * 55);
    const comm = Math.floor(40 + seededRandom(seed++) * 55);

    // Traits (0 to 2 traits)
    const traitCount = Math.floor(seededRandom(seed++) * 2.5); // 0, 1, or 2
    const traits: string[] = [];
    for (let t = 0; t < traitCount; t++) {
      const traitKey = ALL_TRAIT_KEYS[Math.floor(seededRandom(seed++) * ALL_TRAIT_KEYS.length)];
      if (!traits.includes(traitKey)) {
        traits.push(traitKey);
      }
    }

    const initial = surname.charAt(0) + givenName.charAt(0);
    const name = `${initial}.${surname} (${role})`;
    const salary = Math.floor(25 + (arch + prompt + infra + sop + comm) / 10);
    const loyalty = factionId ? Math.floor(60 + seededRandom(seed++) * 38) : 50;
    const avatarBg = AVATAR_COLORS[Math.floor(seededRandom(seed++) * AVATAR_COLORS.length)];

    const derived = deriveOfficerAttributes(
      { architecture: arch, promptFineTuning: prompt, infraCompute: infra, sopDocs: sop, orgComm: comm },
      loyalty
    );

    officersMap[id] = {
      id,
      rotkOriginalName: rotkName,
      name,
      role,
      factionId,
      stats: {
        architecture: arch,
        promptFineTuning: prompt,
        infraCompute: infra,
        sopDocs: sop,
        orgComm: comm
      },
      traits,
      salary,
      loyalty,
      cityId: null,
      ...derived,
      energy: 100,
      burnout: false,
      onboardingPenaltySprints: factionId ? 0 : 1,
      currentTaskId: null,
      avatarBg,
      bio: `삼국지 10의 ${surname} 계열 인재를 모티브로 탄생한 AI 전문 엔지니어입니다. 능통 스탯 합계: ${arch + prompt + infra + sop + comm}`
    };
  }

  return officersMap;
}

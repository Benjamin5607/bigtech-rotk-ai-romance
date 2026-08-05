import { City, FactionId } from '../types/game';

/** 24 AI-themed ROTK cities across NA / EU / APAC / ME */
export const INITIAL_CITIES: City[] = [
  // ── North America (OpenAI-MS / 魏) ──
  {
    id: 'city_sv',
    name: '실리콘낙양',
    nameEn: 'Silicon Luoyang (Silicon Valley)',
    region: 'NA',
    x: 12, y: 38,
    ownerFactionId: 'openai_ms',
    development: 92, defense: 85, gpuCapacity: 45000,
    monthlyIncome: 420, garrisonOfficerIds: ['off_001'], unrest: 5
  },
  {
    id: 'city_sea',
    name: '시애틀형주',
    nameEn: 'Seattle Xiangzhou',
    region: 'NA',
    x: 10, y: 28,
    ownerFactionId: 'openai_ms',
    development: 78, defense: 72, gpuCapacity: 22000,
    monthlyIncome: 280, garrisonOfficerIds: ['off_008'], unrest: 8
  },
  {
    id: 'city_aus',
    name: '오스틴읍',
    nameEn: 'Austin Yi (Texas Hub)',
    region: 'NA',
    x: 22, y: 48,
    ownerFactionId: 'openai_ms',
    development: 70, defense: 65, gpuCapacity: 15000,
    monthlyIncome: 190, garrisonOfficerIds: ['off_013'], unrest: 12
  },
  {
    id: 'city_vai',
    name: '버지니아관',
    nameEn: 'Virginia Pass (Stargate DC)',
    region: 'NA',
    x: 28, y: 36,
    ownerFactionId: 'openai_ms',
    development: 88, defense: 90, gpuCapacity: 60000,
    monthlyIncome: 510, garrisonOfficerIds: ['off_009'], unrest: 6
  },
  {
    id: 'city_nyc',
    name: '뉴욕성',
    nameEn: 'New York Fort',
    region: 'NA',
    x: 32, y: 32,
    ownerFactionId: 'openai_ms',
    development: 75, defense: 70, gpuCapacity: 18000,
    monthlyIncome: 240, garrisonOfficerIds: [], unrest: 10
  },
  {
    id: 'city_tor',
    name: '토론토군',
    nameEn: 'Toronto Jun',
    region: 'NA',
    x: 30, y: 22,
    ownerFactionId: 'openai_ms',
    development: 62, defense: 58, gpuCapacity: 8000,
    monthlyIncome: 120, garrisonOfficerIds: [], unrest: 15
  },

  // ── Europe (Google-Anthropic / 蜀·吴) ──
  {
    id: 'city_dub',
    name: '더블린읍',
    nameEn: 'Dublin Yi (EU HQ)',
    region: 'EU',
    x: 42, y: 26,
    ownerFactionId: 'google_anthropic',
    development: 80, defense: 68, gpuCapacity: 20000,
    monthlyIncome: 260, garrisonOfficerIds: ['off_005'], unrest: 7
  },
  {
    id: 'city_fra',
    name: '프랑크푸르트성',
    nameEn: 'Frankfurt Fort',
    region: 'EU',
    x: 48, y: 30,
    ownerFactionId: 'google_anthropic',
    development: 85, defense: 75, gpuCapacity: 38000,
    monthlyIncome: 380, garrisonOfficerIds: ['off_002'], unrest: 5
  },
  {
    id: 'city_lon',
    name: '런던항',
    nameEn: 'London Port',
    region: 'EU',
    x: 44, y: 24,
    ownerFactionId: 'google_anthropic',
    development: 72, defense: 66, gpuCapacity: 14000,
    monthlyIncome: 200, garrisonOfficerIds: ['off_012'], unrest: 9
  },
  {
    id: 'city_zur',
    name: '취리히관',
    nameEn: 'Zurich Pass',
    region: 'EU',
    x: 50, y: 28,
    ownerFactionId: 'google_anthropic',
    development: 68, defense: 72, gpuCapacity: 10000,
    monthlyIncome: 160, garrisonOfficerIds: [], unrest: 11
  },
  {
    id: 'city_par',
    name: '파리성',
    nameEn: 'Paris Fort',
    region: 'EU',
    x: 46, y: 32,
    ownerFactionId: 'google_anthropic',
    development: 65, defense: 60, gpuCapacity: 9000,
    monthlyIncome: 140, garrisonOfficerIds: [], unrest: 14
  },
  {
    id: 'city_ams',
    name: '암스테르담항',
    nameEn: 'Amsterdam Port',
    region: 'EU',
    x: 47, y: 22,
    ownerFactionId: 'google_anthropic',
    development: 70, defense: 64, gpuCapacity: 12000,
    monthlyIncome: 175, garrisonOfficerIds: ['off_015'], unrest: 10
  },

  // ── Asia-Pacific (Meta Llama / 吴) ──
  {
    id: 'city_tok',
    name: '동경읍',
    nameEn: 'Tokyo Yi (APAC Edge)',
    region: 'APAC',
    x: 82, y: 34,
    ownerFactionId: 'meta_llama',
    development: 82, defense: 70, gpuCapacity: 28000,
    monthlyIncome: 310, garrisonOfficerIds: ['off_006'], unrest: 8
  },
  {
    id: 'city_sgp',
    name: '신가포성',
    nameEn: 'Singapore Fort',
    region: 'APAC',
    x: 72, y: 58,
    ownerFactionId: 'meta_llama',
    development: 78, defense: 68, gpuCapacity: 22000,
    monthlyIncome: 270, garrisonOfficerIds: ['off_007'], unrest: 7
  },
  {
    id: 'city_sel',
    name: '한성',
    nameEn: 'Seoul Hanseong',
    region: 'APAC',
    x: 78, y: 30,
    ownerFactionId: 'meta_llama',
    development: 74, defense: 72, gpuCapacity: 18000,
    monthlyIncome: 220, garrisonOfficerIds: ['off_014'], unrest: 9
  },
  {
    id: 'city_mum',
    name: '뭄바이관',
    nameEn: 'Mumbai Pass',
    region: 'APAC',
    x: 62, y: 48,
    ownerFactionId: 'meta_llama',
    development: 58, defense: 55, gpuCapacity: 12000,
    monthlyIncome: 130, garrisonOfficerIds: [], unrest: 18
  },
  {
    id: 'city_bkk',
    name: '방콕항',
    nameEn: 'Bangkok Port',
    region: 'APAC',
    x: 70, y: 52,
    ownerFactionId: 'meta_llama',
    development: 55, defense: 50, gpuCapacity: 7000,
    monthlyIncome: 95, garrisonOfficerIds: [], unrest: 20
  },
  {
    id: 'city_syd',
    name: '시드니군',
    nameEn: 'Sydney Jun',
    region: 'APAC',
    x: 86, y: 68,
    ownerFactionId: 'meta_llama',
    development: 60, defense: 58, gpuCapacity: 9000,
    monthlyIncome: 110, garrisonOfficerIds: [], unrest: 16
  },

  // ── Middle East & emerging hubs (Niche Startups / 群雄) ──
  {
    id: 'city_tlv',
    name: '텔아비브읍',
    nameEn: 'Tel Aviv Yi (Startup Alley)',
    region: 'ME',
    x: 56, y: 42,
    ownerFactionId: 'niche_startups',
    development: 68, defense: 55, gpuCapacity: 6000,
    monthlyIncome: 145, garrisonOfficerIds: ['off_011'], unrest: 12
  },
  {
    id: 'city_szn',
    name: '선전성',
    nameEn: 'Shenzhen Fort (Hardware Belt)',
    region: 'APAC',
    x: 74, y: 44,
    ownerFactionId: 'niche_startups',
    development: 72, defense: 60, gpuCapacity: 12000,
    monthlyIncome: 180, garrisonOfficerIds: [], unrest: 14
  },
  {
    id: 'city_blr',
    name: '방갈로르관',
    nameEn: 'Bangalore Pass',
    region: 'APAC',
    x: 64, y: 50,
    ownerFactionId: 'niche_startups',
    development: 64, defense: 52, gpuCapacity: 8000,
    monthlyIncome: 125, garrisonOfficerIds: [], unrest: 17
  },
  {
    id: 'city_dxb',
    name: '두바이항',
    nameEn: 'Dubai Port (ME Gateway)',
    region: 'ME',
    x: 58, y: 46,
    ownerFactionId: 'niche_startups',
    development: 58, defense: 48, gpuCapacity: 5000,
    monthlyIncome: 100, garrisonOfficerIds: [], unrest: 19
  },
  {
    id: 'city_den',
    name: '덴버군',
    nameEn: 'Denver Jun (Solar SMR)',
    region: 'NA',
    x: 20, y: 36,
    ownerFactionId: 'niche_startups',
    development: 52, defense: 45, gpuCapacity: 4000,
    monthlyIncome: 85, garrisonOfficerIds: [], unrest: 22
  },
  {
    id: 'city_hel',
    name: '헬싱키성',
    nameEn: 'Helsinki Fort (Nordic Edge)',
    region: 'EU',
    x: 52, y: 16,
    ownerFactionId: 'niche_startups',
    development: 56, defense: 50, gpuCapacity: 5500,
    monthlyIncome: 105, garrisonOfficerIds: [], unrest: 18
  }
];

export function getCitiesByFaction(factionId: FactionId): City[] {
  return INITIAL_CITIES.filter(c => c.ownerFactionId === factionId);
}

export function cloneInitialCities(): City[] {
  return JSON.parse(JSON.stringify(INITIAL_CITIES));
}

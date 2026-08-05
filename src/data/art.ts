import { FactionId, OfficerRole, ScenarioId } from '../types/game';

/** Relative paths required for Electron file:// (absolute /art breaks). */
const A = (p: string) => `./art/${p}`;

/** Key officer id → unique portrait */
export const KEY_PORTRAITS: Record<string, string> = {
  off_001: A('portraits/portrait-cho.png'),
  off_002: A('portraits/portrait-zhuge.png'),
  off_003: A('portraits/portrait-guan.png'),
  off_004: A('portraits/portrait-zhang.png'),
  off_005: A('portraits/portrait-liu.png'),
  off_006: A('portraits/portrait-sun.png'),
  off_007: A('portraits/portrait-zhou.png'),
  off_008: A('portraits/portrait-sima.png'),
  off_009: A('portraits/portrait-xun.png'),
  off_010: A('portraits/portrait-lubu.png'),
  off_011: A('portraits/portrait-yuan.png'),
  off_012: A('portraits/portrait-zhao.png'),
  off_013: A('portraits/portrait-guo.png'),
  off_014: A('portraits/portrait-luxun.png'),
  off_015: A('portraits/portrait-pang.png')
};

const ROLE_PORTRAITS: Record<OfficerRole, string> = {
  'Chief Executive': A('portraits/portrait-cho.png'),
  'Chief Scientist': A('portraits/portrait-zhuge.png'),
  'Lead Architect': A('portraits/portrait-role-architect.png'),
  'Infra Wizard': A('portraits/portrait-role-infra.png'),
  'Senior Engineer': A('portraits/portrait-role-senior.png'),
  'AI Researcher': A('portraits/portrait-role-researcher.png'),
  'Junior PM': A('portraits/portrait-role-pm.png')
};

const ROLE_VARIANTS: string[] = [
  A('portraits/portrait-role-senior.png'),
  A('portraits/portrait-role-researcher.png'),
  A('portraits/portrait-role-infra.png'),
  A('portraits/portrait-role-pm.png'),
  A('portraits/portrait-role-architect.png'),
  A('portraits/portrait-role-female-researcher.png'),
  A('portraits/portrait-role-female-engineer.png'),
  A('portraits/portrait-role-junior.png'),
  A('portraits/portrait-zhao.png'),
  A('portraits/portrait-guo.png'),
  A('portraits/portrait-xun.png'),
  A('portraits/portrait-luxun.png')
];

export function getOfficerPortrait(officerId: string, _role: OfficerRole): string {
  return A(`roster/${officerId}.png`);
}

export function getOfficerPortraitFallback(officerId: string, role?: OfficerRole): string {
  if (KEY_PORTRAITS[officerId]) return KEY_PORTRAITS[officerId];
  if (role && ROLE_PORTRAITS[role]) return ROLE_PORTRAITS[role];
  const num = parseInt(officerId.replace(/\D/g, ''), 10) || 0;
  return ROLE_VARIANTS[num % ROLE_VARIANTS.length];
}

export const FACTION_EMBLEMS: Record<FactionId, string> = {
  openai_ms: A('factions/faction-openai-ms.png'),
  google_anthropic: A('factions/faction-google-anthropic.png'),
  meta_llama: A('factions/faction-meta-llama.png'),
  niche_startups: A('factions/faction-startups.png')
};

export const SCENARIO_ART: Record<ScenarioId, string> = {
  scenario_1_2024: A('bg/scenario-blackwell.png'),
  scenario_2_llama: A('bg/scenario-llama.png'),
  scenario_3_stargate: A('bg/scenario-stargate.png'),
  scenario_4_agentic: A('bg/scenario-agentic.png')
};

export const ART = {
  splash: A('bg/splash-title.png'),
  warroom: A('bg/bg-warroom.png'),
  crisis: A('bg/bg-crisis.png'),
  worldMap: A('bg/world-map-full.png'),
  chapterOpening: A('bg/cg-chapter-opening.png'),
  redCliff: A('bg/cg-redcliff.png'),
  stargateBattle: A('bg/cg-stargate-battle.png'),
  icon: A('icon/app-icon.png')
};

export const GALLERY_OFFICER_IDS = [
  'off_001', 'off_002', 'off_003', 'off_005', 'off_006',
  'off_007', 'off_008', 'off_010', 'off_012', 'off_015'
];

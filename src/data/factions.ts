import { Faction, FactionId } from '../types/game';

export const INITIAL_FACTIONS: Record<FactionId, Faction> = {
  openai_ms: {
    id: 'openai_ms',
    name: 'OpenAI / Microsoft',
    alias: '위나라 격 (프론티어 패권)',
    leaderId: 'off_001',
    leaderName: 'J.J. Cho',
    capitalRunway: 8500, // $8.5B
    dailyBurnRate: 120,  // $120k/day
    computeH100: 45000,
    computeBlackwell: 12000,
    powerCapacityGW: 1.2,
    marketShare: 42,
    techDebt: 15,
    slaRate: 99.8,
    color: '#3b82f6', // Blue
    logoSymbol: '🌐'
  },
  google_anthropic: {
    id: 'google_anthropic',
    name: 'Google / Anthropic',
    alias: '촉/오 연합 격 (기술/윤리 정통파)',
    leaderId: 'off_005',
    leaderName: 'B.Y. Liu',
    capitalRunway: 7200, // $7.2B
    dailyBurnRate: 95,   // $95k/day
    computeH100: 38000,
    computeBlackwell: 8500,
    powerCapacityGW: 0.9,
    marketShare: 31,
    techDebt: 22,
    slaRate: 99.5,
    color: '#10b981', // Emerald Green
    logoSymbol: '🧠'
  },
  meta_llama: {
    id: 'meta_llama',
    name: 'Meta Llama Alliance',
    alias: '강남의 맹주 격 (오픈소스 무료 대전)',
    leaderId: 'off_006',
    leaderName: 'Q.S. Sun',
    capitalRunway: 6000, // $6.0B
    dailyBurnRate: 80,   // $80k/day
    computeH100: 55000,
    computeBlackwell: 6000,
    powerCapacityGW: 1.1,
    marketShare: 18,
    techDebt: 28,
    slaRate: 98.9,
    color: '#8b5cf6', // Purple
    logoSymbol: '🦙'
  },
  niche_startups: {
    id: 'niche_startups',
    name: 'Agentic Startups Union',
    alias: '틈새 스타트업 연합 (자율 에이전트)',
    leaderId: 'off_011',
    leaderName: 'S.Y. Yuan',
    capitalRunway: 1800, // $1.8B
    dailyBurnRate: 35,   // $35k/day
    computeH100: 12000,
    computeBlackwell: 1500,
    powerCapacityGW: 0.3,
    marketShare: 9,
    techDebt: 35,
    slaRate: 97.5,
    color: '#f59e0b', // Amber
    logoSymbol: '⚡'
  }
};

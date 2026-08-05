import type { FactionId } from '../types/game';

export const FACTION_I18N: Record<FactionId, { nameEn: string; aliasEn: string }> = {
  openai_ms: { nameEn: 'OpenAI / Microsoft', aliasEn: 'Wei Realm — Frontier Hegemon' },
  google_anthropic: { nameEn: 'Google / Anthropic', aliasEn: 'Shu–Wu Alliance — Tech & Ethics Orthodoxy' },
  meta_llama: { nameEn: 'Meta Llama Alliance', aliasEn: 'Jiangnan Overlord — Open-Source Free War' },
  niche_startups: { nameEn: 'Agentic Startups Union', aliasEn: 'Niche Startup Coalition — Autonomous Agents' }
};

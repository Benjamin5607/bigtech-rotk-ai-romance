import { DiplomacyRelation, FactionId } from '../types/game';

const FACTIONS: FactionId[] = ['openai_ms', 'google_anthropic', 'meta_llama', 'niche_startups'];

/** Build symmetric-ish initial diplomacy matrix */
function buildInitialRelations(): DiplomacyRelation[] {
  const relations: DiplomacyRelation[] = [];

  const defaults: Record<FactionId, Partial<Record<FactionId, { status: DiplomacyRelation['status']; favor: number }>>> = {
    openai_ms: {
      google_anthropic: { status: 'war', favor: -60 },
      meta_llama: { status: 'neutral', favor: -20 },
      niche_startups: { status: 'trade', favor: 15 }
    },
    google_anthropic: {
      openai_ms: { status: 'war', favor: -55 },
      meta_llama: { status: 'ally', favor: 45 },
      niche_startups: { status: 'trade', favor: 25 }
    },
    meta_llama: {
      openai_ms: { status: 'neutral', favor: -15 },
      google_anthropic: { status: 'ally', favor: 50 },
      niche_startups: { status: 'neutral', favor: 10 }
    },
    niche_startups: {
      openai_ms: { status: 'trade', favor: 20 },
      google_anthropic: { status: 'trade', favor: 30 },
      meta_llama: { status: 'neutral', favor: 5 }
    }
  };

  for (const from of FACTIONS) {
    for (const to of FACTIONS) {
      if (from === to) continue;
      const preset = defaults[from]?.[to];
      relations.push({
        fromFaction: from,
        toFaction: to,
        status: preset?.status ?? 'neutral',
        favor: preset?.favor ?? 0
      });
    }
  }

  return relations;
}

export const INITIAL_DIPLOMACY: DiplomacyRelation[] = buildInitialRelations();

export function cloneInitialDiplomacy(): DiplomacyRelation[] {
  return JSON.parse(JSON.stringify(INITIAL_DIPLOMACY));
}

export function getRelation(
  relations: DiplomacyRelation[],
  from: FactionId,
  to: FactionId
): DiplomacyRelation | undefined {
  return relations.find(r => r.fromFaction === from && r.toFaction === to);
}

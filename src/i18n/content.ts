import type { Locale } from './dictionary';
import { L } from './localize';
import { SCENARIO_I18N } from './scenarioI18n';
import { EVENT_I18N } from './eventI18n';
import { FACTION_I18N } from './factionI18n';
import { TASK_BACKLOG_POOL } from '../data/taskBacklog';
import type { Scenario, RiskEvent, EventOption, Faction, FactionId, WaterfallPhase, AgileTask } from '../types/game';

export function scenarioTitle(s: Scenario, locale: Locale): string {
  return L(locale, s.title, SCENARIO_I18N[s.id]?.titleEn);
}

export function scenarioSubtitle(s: Scenario, locale: Locale): string {
  return L(locale, s.subtitle, SCENARIO_I18N[s.id]?.subtitleEn);
}

export function scenarioStory(s: Scenario, locale: Locale): string {
  return L(locale, s.bgStory, SCENARIO_I18N[s.id]?.bgStoryEn);
}

export function phaseName(phase: WaterfallPhase, scenarioId: string, locale: Locale): string {
  return L(locale, phase.name, SCENARIO_I18N[scenarioId as keyof typeof SCENARIO_I18N]?.phases?.[phase.id]?.nameEn);
}

export function phaseDesc(phase: WaterfallPhase, scenarioId: string, locale: Locale): string {
  return L(locale, phase.description, SCENARIO_I18N[scenarioId as keyof typeof SCENARIO_I18N]?.phases?.[phase.id]?.descriptionEn);
}

function poolTaskEn(taskId: string): { titleEn?: string; descriptionEn?: string } | undefined {
  const t = TASK_BACKLOG_POOL.find(p => p.id === taskId);
  if (!t) return undefined;
  return { titleEn: t.titleEn, descriptionEn: t.descriptionEn };
}

export function taskTitle(task: AgileTask, scenarioId: string, locale: Locale): string {
  const fromScenario = SCENARIO_I18N[scenarioId as keyof typeof SCENARIO_I18N]?.tasks?.[task.id]?.titleEn;
  const fromPool = poolTaskEn(task.id)?.titleEn;
  return L(locale, task.title, fromScenario || fromPool);
}

export function taskDesc(task: AgileTask, scenarioId: string, locale: Locale): string {
  const fromScenario = SCENARIO_I18N[scenarioId as keyof typeof SCENARIO_I18N]?.tasks?.[task.id]?.descriptionEn;
  const fromPool = poolTaskEn(task.id)?.descriptionEn;
  return L(locale, task.description, fromScenario || fromPool);
}

export function eventRotkName(ev: RiskEvent, locale: Locale): string {
  return L(locale, ev.rotkEventName, EVENT_I18N[ev.id]?.rotkEventNameEn);
}

export function eventAiName(ev: RiskEvent, locale: Locale): string {
  return L(locale, ev.aiEventName, EVENT_I18N[ev.id]?.aiEventNameEn);
}

export function eventDesc(ev: RiskEvent, locale: Locale): string {
  return L(locale, ev.description, EVENT_I18N[ev.id]?.descriptionEn);
}

export function eventImpact(ev: RiskEvent, locale: Locale): string {
  return L(locale, ev.impactText, EVENT_I18N[ev.id]?.impactTextEn);
}

export function eventOptLabel(ev: RiskEvent, opt: EventOption, locale: Locale): string {
  return L(locale, opt.label, EVENT_I18N[ev.id]?.options?.[opt.id]?.labelEn);
}

export function eventOptDesc(ev: RiskEvent, opt: EventOption, locale: Locale): string {
  return L(locale, opt.description, EVENT_I18N[ev.id]?.options?.[opt.id]?.descriptionEn);
}

export function factionName(fac: Faction, locale: Locale): string {
  return L(locale, fac.name, FACTION_I18N[fac.id]?.nameEn);
}

export function factionAlias(fac: Faction, locale: Locale): string {
  return L(locale, fac.alias, FACTION_I18N[fac.id]?.aliasEn);
}

export function factionNameById(id: FactionId | null, factions: Record<FactionId, Faction>, locale: Locale, freeKo: string, freeEn: string): string {
  if (!id) return L(locale, freeKo, freeEn);
  return factionName(factions[id], locale);
}

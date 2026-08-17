import React, { useMemo, useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import {
  CrisisPlaybook,
  CrisisPlaybookStep,
  IncidentSeverity,
  RiskResponseStrategy
} from '../../types/game';
import { t } from '../../i18n/dictionary';
import { eventAiName } from '../../i18n/content';
import { RISK_EVENTS } from '../../data/events';
import {
  ShieldAlert,
  Plus,
  Siren,
  Clock,
  User,
  BookOpen,
  Play,
  Trash2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';

const SEVERITIES: IncidentSeverity[] = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STRATEGIES: RiskResponseStrategy[] = ['Avoid', 'Mitigate', 'Transfer', 'Accept', 'Escalate'];

const emptyPlaybook = (): CrisisPlaybook => ({
  id: `pb_custom_${Date.now()}`,
  name: '',
  nameEn: '',
  triggerEventId: null,
  severity: 'SEV2',
  category: '',
  categoryEn: '',
  strategy: 'Mitigate',
  rtoMinutes: 240,
  rpoMinutes: 60,
  communicationPlan: '',
  communicationPlanEn: '',
  steps: [
    {
      id: 's1',
      order: 1,
      title: '',
      titleEn: '',
      action: '',
      actionEn: '',
      ownerRole: 'Junior PM',
      slaMinutes: 30
    }
  ],
  assignedCommanderId: null,
  lastDrillDate: null,
  readinessScore: 20
});

export const CrisisPlaybookPanel: React.FC = () => {
  const {
    locale,
    crisisPlaybooks,
    officers,
    playerFactionId,
    upsertCrisisPlaybook,
    removeCrisisPlaybook,
    setPlaybookCommander,
    runPlaybookDrill,
    activeEvent
  } = useGameStore();

  const myOfficers = useMemo(
    () => Object.values(officers).filter(o => o.factionId === playerFactionId),
    [officers, playerFactionId]
  );

  const [expanded, setExpanded] = useState<string | null>(null);
  const [editing, setEditing] = useState<CrisisPlaybook | null>(null);

  const severityColor = (s: IncidentSeverity) => {
    if (s === 'SEV1') return 'text-rose-400 border-rose-500/40 bg-rose-500/10';
    if (s === 'SEV2') return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    if (s === 'SEV3') return 'text-yellow-300 border-yellow-500/40 bg-yellow-500/10';
    return 'text-slate-300 border-slate-600 bg-slate-800';
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    playSound('click');
    upsertCrisisPlaybook(editing);
    setEditing(null);
  };

  const updateStep = (idx: number, patch: Partial<CrisisPlaybookStep>) => {
    if (!editing) return;
    const steps = editing.steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    setEditing({ ...editing, steps });
  };

  const avgReadiness = useMemo(() => {
    if (crisisPlaybooks.length === 0) return 0;
    return Math.round(crisisPlaybooks.reduce((s, p) => s + p.readinessScore, 0) / crisisPlaybooks.length);
  }, [crisisPlaybooks]);

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            {t('crisis_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-3xl">{t('crisis_subtitle', locale)}</p>
        </div>
        <button
          onClick={() => {
            playSound('click');
            setEditing(emptyPlaybook());
          }}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          {t('crisis_add', locale)}
        </button>
      </div>

      {/* Active AI Crisis Shield Banner */}
      <div className={`rotk-box p-4 rounded-xl flex items-center justify-between gap-4 border ${avgReadiness >= 75 ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-amber-500/40 bg-amber-950/20'}`}>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${avgReadiness >= 75 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
            <Siren className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-slate-100 text-sm">
                {locale === 'ko' ? '🛡️ AI 위기 자동 방어막 시스템' : '🛡️ AI Crisis Defense Shield'}
              </h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${avgReadiness >= 75 ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'}`}>
                {locale === 'ko' ? `평균 준비도 ${avgReadiness}%` : `Avg Readiness ${avgReadiness}%`}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {avgReadiness >= 75
                ? (locale === 'ko' ? '✅ 매뉴얼 준비도 75% 이상! 돌발 위기 발생 시 AI 방어막이 피해를 80% 자동 차단하고 제압합니다.' : '✅ Playbook Readiness >= 75%! AI Shield automatically neutralizes 80% of crisis damage.')
                : (locale === 'ko' ? '⚠️ 훈련(Drill)을 실시하여 매뉴얼 준비도를 75% 이상으로 높이면 돌발 위기가 자동으로 차단됩니다.' : '⚠️ Run drills to boost playbook readiness above 75% for automated crisis interception.')}
            </p>
          </div>
        </div>
      </div>

      {/* Standards reference strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
        <div className="rotk-box p-3 rounded-lg">
          <div className="font-bold text-amber-400 mb-1">PMP Risk Response</div>
          <div className="text-slate-400">Avoid / Mitigate / Transfer / Accept / Escalate</div>
        </div>
        <div className="rotk-box p-3 rounded-lg">
          <div className="font-bold text-cyan-400 mb-1">ITIL Incident</div>
          <div className="text-slate-400">SEV1–4 · Incident Commander · RTO/RPO</div>
        </div>
        <div className="rotk-box p-3 rounded-lg">
          <div className="font-bold text-purple-400 mb-1">Lean Six Sigma Control</div>
          <div className="text-slate-400">Tabletop drill · CAPA · Control plan readiness</div>
        </div>
      </div>

      {crisisPlaybooks.length === 0 && (
        <div className="rotk-box p-8 rounded-xl text-center text-slate-400 text-xs">{t('crisis_empty', locale)}</div>
      )}

      <div className="space-y-3">
        {crisisPlaybooks.map(pb => {
          const isOpen = expanded === pb.id;
          const commander = pb.assignedCommanderId ? officers[pb.assignedCommanderId] : null;
          const linkedEvt = RISK_EVENTS.find(e => e.id === pb.triggerEventId);
          const matchesActive = activeEvent && pb.triggerEventId === activeEvent.id;

          return (
            <div
              key={pb.id}
              className={`rotk-box rounded-xl overflow-hidden ${matchesActive ? 'rotk-box-gold' : ''}`}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : pb.id)}
                className="w-full p-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-slate-900/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Siren className={`w-5 h-5 shrink-0 ${pb.severity === 'SEV1' ? 'text-rose-400' : 'text-amber-400'}`} />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-100 text-sm truncate">
                      {locale === 'ko' ? pb.name : pb.nameEn}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {locale === 'ko' ? pb.category : pb.categoryEn}
                      {linkedEvt ? ` · ${eventAiName(linkedEvt, locale)}` : ''}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className={`px-2 py-0.5 rounded border font-mono font-bold ${severityColor(pb.severity)}`}>
                    {pb.severity}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {pb.strategy}
                  </span>
                  <span className="font-mono text-emerald-400">
                    {t('crisis_readiness', locale)} {pb.readinessScore}%
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-800 p-4 space-y-4 text-xs">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono">
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                      <div className="text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> RTO</div>
                      <div className="text-amber-300 font-bold">{pb.rtoMinutes} {t('crisis_minutes', locale)}</div>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                      <div className="text-slate-500">RPO</div>
                      <div className="text-cyan-300 font-bold">{pb.rpoMinutes} {t('crisis_minutes', locale)}</div>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 col-span-2">
                      <div className="text-slate-500 flex items-center gap-1"><User className="w-3 h-3" /> {t('crisis_commander', locale)}</div>
                      <select
                        value={pb.assignedCommanderId || ''}
                        onChange={e => {
                          playSound('click');
                          setPlaybookCommander(pb.id, e.target.value || null);
                        }}
                        className="mt-1 w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                      >
                        <option value="">— {t('none', locale)} —</option>
                        {myOfficers.map(o => (
                          <option key={o.id} value={o.id}>{o.name}</option>
                        ))}
                      </select>
                      {commander && (
                        <div className="text-[10px] text-slate-400 mt-1">{commander.role}</div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold text-slate-200 mb-1">{t('crisis_comms', locale)}</div>
                    <p className="text-slate-400 bg-slate-950 p-3 rounded border border-slate-800 leading-relaxed">
                      {locale === 'ko' ? pb.communicationPlan : pb.communicationPlanEn}
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      {t('crisis_steps', locale)}
                    </div>
                    <ol className="space-y-2">
                      {pb.steps.map(step => (
                        <li key={step.id} className="bg-slate-950 p-3 rounded border border-slate-800 flex gap-3">
                          <span className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 font-black flex items-center justify-center shrink-0">
                            {step.order}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-slate-100">
                              {locale === 'ko' ? step.title : step.titleEn}
                            </div>
                            <div className="text-slate-400 mt-0.5">
                              {locale === 'ko' ? step.action : step.actionEn}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-1 font-mono">
                              {locale === 'ko' ? '담당' : 'Owner'}: {step.ownerRole} · SLA: {step.slaMinutes} {t('crisis_minutes', locale)}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={() => {
                        playSound('click');
                        runPlaybookDrill(pb.id);
                      }}
                      className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {t('crisis_drill', locale)} ($5M)
                    </button>
                    <button
                      onClick={() => {
                        playSound('click');
                        setEditing({ ...pb });
                      }}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg"
                    >
                      {t('edit', locale)}
                    </button>
                    <button
                      onClick={() => {
                        playSound('click');
                        removeCrisisPlaybook(pb.id);
                      }}
                      className="px-3 py-2 bg-rose-900/40 hover:bg-rose-800/50 text-rose-300 font-semibold rounded-lg flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {t('delete', locale)}
                    </button>
                    {pb.lastDrillDate && (
                      <span className="ml-auto text-slate-500 font-mono self-center">
                        Last drill: {pb.lastDrillDate}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={saveEdit} className="rotk-box max-w-2xl w-full my-8 p-6 rounded-2xl border-amber-500/50 space-y-4 text-xs">
            <h3 className="font-bold text-amber-400 text-base">{t('crisis_add', locale)} / {t('edit', locale)}</h3>

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Name (KO)"
                value={editing.name}
                onChange={e => setEditing({ ...editing, name: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-3 py-2"
              />
              <input
                placeholder="Name (EN)"
                value={editing.nameEn}
                onChange={e => setEditing({ ...editing, nameEn: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-3 py-2"
              />
              <input
                placeholder={t('crisis_category', locale) + ' (KO)'}
                value={editing.category}
                onChange={e => setEditing({ ...editing, category: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-3 py-2"
              />
              <input
                placeholder="Category (EN)"
                value={editing.categoryEn}
                onChange={e => setEditing({ ...editing, categoryEn: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <div>
                <label className="text-slate-400 block mb-1">{t('crisis_severity', locale)}</label>
                <select
                  value={editing.severity}
                  onChange={e => setEditing({ ...editing, severity: e.target.value as IncidentSeverity })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-2"
                >
                  {SEVERITIES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">{t('crisis_strategy', locale)}</label>
                <select
                  value={editing.strategy}
                  onChange={e => setEditing({ ...editing, strategy: e.target.value as RiskResponseStrategy })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-2"
                >
                  {STRATEGIES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">{t('crisis_rto', locale)}</label>
                <input
                  type="number"
                  value={editing.rtoMinutes}
                  onChange={e => setEditing({ ...editing, rtoMinutes: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-2 font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">{t('crisis_rpo', locale)}</label>
                <input
                  type="number"
                  value={editing.rpoMinutes}
                  onChange={e => setEditing({ ...editing, rpoMinutes: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-2 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{t('crisis_link_event', locale)}</label>
              <select
                value={editing.triggerEventId || ''}
                onChange={e => setEditing({ ...editing, triggerEventId: e.target.value || null })}
                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                <option value="">— {t('none', locale)} —</option>
                {RISK_EVENTS.map(ev => (
                  <option key={ev.id} value={ev.id}>{eventAiName(ev, locale)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{t('crisis_comms', locale)}</label>
              <textarea
                rows={2}
                value={editing.communicationPlan}
                onChange={e => setEditing({ ...editing, communicationPlan: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
              />
              <textarea
                rows={2}
                placeholder="Communication Plan (EN)"
                value={editing.communicationPlanEn}
                onChange={e => setEditing({ ...editing, communicationPlanEn: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 mt-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-slate-400 font-semibold">{t('crisis_steps', locale)}</label>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      steps: [
                        ...editing.steps,
                        {
                          id: `s${editing.steps.length + 1}`,
                          order: editing.steps.length + 1,
                          title: '',
                          titleEn: '',
                          action: '',
                          actionEn: '',
                          ownerRole: 'Junior PM',
                          slaMinutes: 30
                        }
                      ]
                    })
                  }
                  className="text-amber-400 font-bold text-[11px]"
                >
                  + Step
                </button>
              </div>
              {editing.steps.map((step, idx) => (
                <div key={step.id} className="bg-slate-950 p-3 rounded border border-slate-800 grid grid-cols-2 gap-2">
                  <input
                    placeholder="Step title (KO)"
                    value={step.title}
                    onChange={e => updateStep(idx, { title: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1.5"
                  />
                  <input
                    placeholder="Step title (EN)"
                    value={step.titleEn}
                    onChange={e => updateStep(idx, { titleEn: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1.5"
                  />
                  <input
                    placeholder="Action (KO)"
                    value={step.action}
                    onChange={e => updateStep(idx, { action: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1.5 col-span-2"
                  />
                  <input
                    placeholder="Owner role"
                    value={step.ownerRole}
                    onChange={e => updateStep(idx, { ownerRole: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1.5"
                  />
                  <input
                    type="number"
                    placeholder="SLA min"
                    value={step.slaMinutes}
                    onChange={e => updateStep(idx, { slaMinutes: Number(e.target.value) })}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1.5 font-mono"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="flex-1 py-2 bg-slate-800 rounded font-semibold">
                {t('cancel', locale)}
              </button>
              <button type="submit" className="flex-1 py-2 bg-amber-500 text-slate-950 font-bold rounded">
                {t('save', locale)}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

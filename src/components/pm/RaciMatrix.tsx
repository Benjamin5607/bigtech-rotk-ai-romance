import React, { useMemo, useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { RaciCode, PmpProcessGroup, DmaicStage } from '../../types/game';
import { t, RACI_CODE_LABELS } from '../../i18n/dictionary';
import { PROCESS_GROUPS, DMAIC_STAGES } from '../../data/pmStandards';
import { Network, Plus, CheckCircle2, AlertTriangle, Trash2 } from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { OfficerPortrait } from '../common/OfficerPortrait';
import { OfficerHoverCard } from '../common/OfficerHoverCard';

export const RaciMatrix: React.FC = () => {
  const {
    locale,
    workPackages,
    officers,
    playerFactionId,
    setWorkPackageRaci,
    addWorkPackage,
    removeWorkPackage
  } = useGameStore();

  const myOfficers = useMemo(
    () => Object.values(officers).filter(o => o.factionId === playerFactionId).slice(0, 24),
    [officers, playerFactionId]
  );

  const [showAdd, setShowAdd] = useState(false);
  const [editCell, setEditCell] = useState<{ wpId: string; officerId: string } | null>(null);
  const [form, setForm] = useState({
    wbsCode: '',
    name: '',
    nameEn: '',
    description: '',
    descriptionEn: '',
    processGroup: 'Executing' as PmpProcessGroup,
    dmaicStage: 'Improve' as DmaicStage
  });

  const validation = useMemo(() => {
    const issues = workPackages.filter(wp => {
      const aCount = wp.raci.filter(r => r.code === 'A').length;
      return aCount !== 1;
    });
    return { ok: issues.length === 0, issues };
  }, [workPackages]);

  const getCode = (wpId: string, officerId: string): RaciCode | null => {
    const wp = workPackages.find(w => w.id === wpId);
    return wp?.raci.find(r => r.officerId === officerId)?.code || null;
  };

  const handleSetCode = (code: RaciCode | null) => {
    if (!editCell) return;
    playSound('click');
    setWorkPackageRaci(editCell.wpId, editCell.officerId, code);
    setEditCell(null);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.wbsCode || !form.name) return;
    playSound('click');
    addWorkPackage({
      wbsCode: form.wbsCode,
      name: form.name,
      nameEn: form.nameEn || form.name,
      description: form.description,
      descriptionEn: form.descriptionEn || form.description,
      processGroup: form.processGroup,
      dmaicStage: form.dmaicStage
    });
    setShowAdd(false);
    setForm({
      wbsCode: '',
      name: '',
      nameEn: '',
      description: '',
      descriptionEn: '',
      processGroup: 'Executing',
      dmaicStage: 'Improve'
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <Network className="w-5 h-5" />
            {t('raci_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-3xl">{t('raci_subtitle', locale)}</p>
        </div>
        <button
          onClick={() => {
            playSound('click');
            setShowAdd(true);
          }}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          {t('raci_add_wp', locale)}
        </button>
      </div>

      {/* Legend + Validation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rotk-box p-4 rounded-xl text-xs space-y-2">
          <div className="font-bold text-slate-200 mb-2">{t('raci_set_role', locale)}</div>
          {(['R', 'A', 'C', 'I'] as RaciCode[]).map(code => (
            <div key={code} className="flex items-center gap-2">
              <span
                className="w-7 h-7 rounded flex items-center justify-center font-black text-slate-950 text-xs"
                style={{ backgroundColor: RACI_CODE_LABELS[code].color }}
              >
                {code}
              </span>
              <span className="text-slate-300">
                {locale === 'ko' ? RACI_CODE_LABELS[code].ko : RACI_CODE_LABELS[code].en}
                {' — '}
                {t(
                  code === 'R' ? 'raci_legend_r' : code === 'A' ? 'raci_legend_a' : code === 'C' ? 'raci_legend_c' : 'raci_legend_i',
                  locale
                ).replace(/^R — |^A — |^C — |^I — /, '')}
              </span>
            </div>
          ))}
        </div>

        <div className={`rotk-box p-4 rounded-xl text-xs ${validation.ok ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-rose-500/40 bg-rose-950/20'}`}>
          <div className="font-bold text-slate-200 mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {validation.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-400" />
              )}
              <span>{t('raci_validation', locale)}</span>
            </div>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${validation.ok ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}`}>
              {validation.ok ? (locale === 'ko' ? '🏆 거버넌스 완벽' : '🏆 Governance Active') : (locale === 'ko' ? '⚠️ R&R 불명확' : '⚠️ Governance Gap')}
            </span>
          </div>

          {validation.ok ? (
            <div className="text-emerald-300 space-y-1.5">
              <p>✅ {t('raci_valid_ok', locale)}</p>
              <div className="text-[11px] text-emerald-200 bg-emerald-900/40 p-2.5 rounded border border-emerald-500/40 font-mono">
                {locale === 'ko'
                  ? '🎯 [실시간 거버넌스 시너지 버프]: 테스크 작업 속도 +20% | 런웨이 소모 -10% | 일일 SLA +0.03% 상승 적용 중!'
                  : '🎯 [Live Governance Synergy]: Task Speed +20% | Runway Burn -10% | Daily SLA +0.03%'}
              </div>
            </div>
          ) : (
            <div className="text-rose-300 space-y-1.5">
              <p>❌ {t('raci_valid_fail', locale)}</p>
              <div className="text-[11px] text-rose-200 bg-rose-900/40 p-2.5 rounded border border-rose-500/40">
                {locale === 'ko'
                  ? '⚠️ R&R 결손으로 의사결정 병목 발생: 테스크 속도 -15% | 일일 기술 부채 +0.15 누적'
                  : '⚠️ Approval bottleneck: Task Speed -15% | Daily Tech Debt +0.15'}
              </div>
            </div>
          )}

          {!validation.ok && (
            <ul className="mt-2 space-y-1 text-slate-400">
              {validation.issues.map(wp => (
                <li key={wp.id}>
                  WBS {wp.wbsCode}: {locale === 'ko' ? wp.name : wp.nameEn} — A count ={' '}
                  {wp.raci.filter(r => r.code === 'A').length}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Matrix Table */}
      <div className="rotk-box p-4 rounded-xl overflow-x-auto">
        {myOfficers.length === 0 ? (
          <p className="text-xs text-slate-400 p-4">{t('raci_no_officers', locale)}</p>
        ) : (
          <table className="w-full text-[11px] border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left p-2 text-slate-400 sticky left-0 bg-[#131a2a] z-10 min-w-[200px]">
                  {t('raci_work_package', locale)}
                </th>
                <th className="p-2 text-slate-400">{t('raci_process_group', locale)}</th>
                <th className="p-2 text-slate-400">{t('raci_dmaic', locale)}</th>
                {myOfficers.map((off, idx) => (
                  <th key={off.id} className="p-2 text-center text-slate-300 font-mono max-w-[72px]">
                    <OfficerHoverCard
                      officer={off}
                      locale={locale}
                      align={idx < 2 ? 'left' : idx > myOfficers.length - 3 ? 'right' : 'center'}
                      className="w-full justify-center"
                    >
                      <button
                        type="button"
                        className="w-full cursor-help focus:outline-none"
                        aria-label={`${off.name}, ${off.role}`}
                      >
                        <div className="mx-auto mb-1 flex justify-center">
                          <OfficerPortrait officer={off} size="xs" />
                        </div>
                        <div className="truncate text-[10px]">{off.name.split(' ')[0]}</div>
                        <div className="truncate text-[9px] text-slate-500 font-sans normal-case leading-tight">
                          {off.role.split(' ').slice(-1)[0]}
                        </div>
                      </button>
                    </OfficerHoverCard>
                  </th>
                ))}
                <th className="p-2 w-10" />
              </tr>
            </thead>
            <tbody>
              {workPackages.map(wp => (
                <tr key={wp.id} className="border-b border-slate-900/80 hover:bg-slate-900/40">
                  <td className="p-2 sticky left-0 bg-[#131a2a] z-10">
                    <div className="flex items-center gap-1.5 font-mono text-amber-400 text-[10px]">
                      <span>{wp.wbsCode}</span>
                      <span className="bg-amber-500/10 text-amber-300 px-1 rounded border border-amber-500/20 text-[9px]">
                        {wp.id === 'wp_1_1' ? '⚡ H100 GPU +20/일' :
                         wp.id === 'wp_1_2' ? '📈 SLA +0.02%/일' :
                         wp.id === 'wp_2_1' ? '🛡️ SLA +0.03%, 기술부채 -0.1/일' :
                         wp.id === 'wp_2_2' ? '🛠️ 기술부채 -0.15/일' :
                         wp.id === 'wp_3_1' ? '🔌 전력 +0.005 GW/일' :
                         wp.id === 'wp_4_1' ? '💵 B2B 매출 +$0.15M/일' :
                         wp.id === 'wp_5_1' ? '📉 번레이트 -3%' : '✨ 작업효율 +10%'}
                      </span>
                    </div>
                    <div className="font-semibold text-slate-100">
                      {locale === 'ko' ? wp.name : wp.nameEn}
                    </div>
                    <div className="text-slate-500 text-[10px] line-clamp-1">
                      {locale === 'ko' ? wp.description : wp.descriptionEn}
                    </div>
                  </td>
                  <td className="p-2 text-center text-slate-400 whitespace-nowrap">{wp.processGroup}</td>
                  <td className="p-2 text-center">
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {wp.dmaicStage}
                    </span>
                  </td>
                  {myOfficers.map(off => {
                    const code = getCode(wp.id, off.id);
                    return (
                      <td key={off.id} className="p-1 text-center">
                        <button
                          onClick={() => {
                            playSound('click');
                            setEditCell({ wpId: wp.id, officerId: off.id });
                          }}
                          className="w-8 h-8 rounded font-black text-xs transition hover:scale-110"
                          style={{
                            backgroundColor: code ? RACI_CODE_LABELS[code].color : '#1e293b',
                            color: code ? '#0f172a' : '#64748b'
                          }}
                        >
                          {code || '·'}
                        </button>
                      </td>
                    );
                  })}
                  <td className="p-1">
                    <button
                      onClick={() => {
                        playSound('click');
                        removeWorkPackage(wp.id);
                      }}
                      className="text-slate-600 hover:text-rose-400 p-1"
                      title={t('delete', locale)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Cell editor */}
      {editCell && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rotk-box max-w-sm w-full p-5 rounded-2xl border-amber-500/50 space-y-4">
            <h3 className="font-bold text-amber-400 text-sm">{t('raci_set_role', locale)}</h3>
            {(() => {
              const off = officers[editCell.officerId];
              if (!off) return null;
              return (
                <div className="flex items-start gap-3 bg-slate-950/60 rounded-xl p-3 border border-slate-800">
                  <OfficerPortrait officer={off} size="md" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="font-bold text-slate-100 text-sm truncate">{off.name}</div>
                    <div className="text-[11px] text-amber-400">
                      {locale === 'ko' ? '직책' : 'Role'}: {off.role}
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] font-mono text-slate-400">
                      <span>{t('stat_architecture', locale)} <b className="text-blue-300">{off.stats.architecture}</b></span>
                      <span>{t('stat_prompt', locale)} <b className="text-violet-300">{off.stats.promptFineTuning}</b></span>
                      <span>{t('stat_infra', locale)} <b className="text-emerald-300">{off.stats.infraCompute}</b></span>
                      <span>{t('stat_sop', locale)} <b className="text-amber-300">{off.stats.sopDocs}</b></span>
                      <span>{t('stat_org_comm', locale)} <b className="text-rose-300">{off.stats.orgComm}</b></span>
                    </div>
                  </div>
                </div>
              );
            })()}
            <div className="grid grid-cols-2 gap-2">
              {(['R', 'A', 'C', 'I'] as RaciCode[]).map(code => (
                <button
                  key={code}
                  onClick={() => handleSetCode(code)}
                  className="py-3 rounded-lg font-black text-slate-950 text-sm"
                  style={{ backgroundColor: RACI_CODE_LABELS[code].color }}
                >
                  {code} — {locale === 'ko' ? RACI_CODE_LABELS[code].ko : RACI_CODE_LABELS[code].en}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleSetCode(null)}
              className="w-full py-2 bg-slate-800 text-slate-300 rounded text-xs font-semibold"
            >
              {t('unassign', locale)} / Clear
            </button>
            <button
              onClick={() => setEditCell(null)}
              className="w-full py-2 text-slate-500 text-xs"
            >
              {t('cancel', locale)}
            </button>
          </div>
        </div>
      )}

      {/* Add WP modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="rotk-box max-w-md w-full p-6 rounded-2xl border-amber-500/50 space-y-3 text-xs">
            <h3 className="font-bold text-amber-400 text-base">{t('raci_add_wp', locale)}</h3>
            <input
              required
              placeholder={t('raci_wbs', locale) + ' (e.g. 6.1)'}
              value={form.wbsCode}
              onChange={e => setForm({ ...form, wbsCode: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <input
              required
              placeholder={locale === 'ko' ? '워크패키지명 (KO)' : 'Work package name (EN)'}
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <input
              placeholder="Name (EN)"
              value={form.nameEn}
              onChange={e => setForm({ ...form, nameEn: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <textarea
              rows={2}
              placeholder="Description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.processGroup}
                onChange={e => setForm({ ...form, processGroup: e.target.value as PmpProcessGroup })}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                {PROCESS_GROUPS.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <select
                value={form.dmaicStage}
                onChange={e => setForm({ ...form, dmaicStage: e.target.value as DmaicStage })}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                {DMAIC_STAGES.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-2 bg-slate-800 rounded font-semibold">
                {t('cancel', locale)}
              </button>
              <button type="submit" className="flex-1 py-2 bg-amber-500 text-slate-950 font-bold rounded">
                {t('create', locale)}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

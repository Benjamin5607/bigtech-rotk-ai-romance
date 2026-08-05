import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import {
  GitCommit,
  CheckCircle2,
  Award,
  ShieldCheck,
  Cpu,
  Flame
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { t } from '../../i18n/dictionary';
import { phaseName, phaseDesc } from '../../i18n/content';

export const WaterfallRoadmap: React.FC = () => {
  const {
    locale,
    scenario,
    factions,
    playerFactionId,
    passWaterfallGate
  } = useGameStore();

  const playerFac = factions[playerFactionId];
  const activePhaseIdx = scenario.phases.find(p => p.status === 'in_progress' || p.status === 'gate_review')?.index || 1;

  const phaseStatusLabel = (status: string) => {
    if (status === 'completed') return t('gate_passed', locale);
    if (status === 'gate_review') return t('gate_review_waiting', locale);
    if (status === 'in_progress') return t('phase_in_progress', locale);
    return t('gate_locked', locale);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <GitCommit className="w-5 h-5" />
            {t('waterfall_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-3xl">{t('waterfall_subtitle', locale)}</p>
        </div>

        <div className="bg-slate-950/80 px-4 py-2 rounded-lg border border-slate-800 text-right">
          <div className="text-[10px] text-slate-400">{t('active_macro_phase', locale)}:</div>
          <div className="text-amber-400 font-bold text-sm">Phase {activePhaseIdx}</div>
        </div>
      </div>

      <div className="space-y-6">
        {scenario.phases.map(phase => {
          const isCompleted = phase.status === 'completed';
          const isInProgress = phase.status === 'in_progress';
          const isGateReview = phase.status === 'gate_review';

          const h100Pass = playerFac.computeH100 >= phase.gateRequirements.minH100;
          const blackwellPass = playerFac.computeBlackwell >= phase.gateRequirements.minBlackwell;

          return (
            <div
              key={phase.id}
              className={`rotk-box p-6 rounded-xl relative overflow-hidden transition ${
                isGateReview ? 'rotk-box-gold' :
                isInProgress ? 'border-amber-500/40 bg-amber-500/5' :
                isCompleted ? 'border-emerald-500/40 opacity-90' : 'opacity-60 border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-md ${
                    isCompleted ? 'bg-emerald-500 text-slate-950' :
                    isGateReview ? 'bg-amber-500 text-slate-950 animate-pulse' :
                    isInProgress ? 'bg-amber-500/20 text-amber-300 border border-amber-500' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : phase.index}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-100 text-base">{phaseName(phase, scenario.id, locale)}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ${
                        isCompleted ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        isGateReview ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 animate-pulse' :
                        isInProgress ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {phaseStatusLabel(phase.status)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1">{phaseDesc(phase, scenario.id, locale)}</p>
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <div className="text-slate-400">{t('baseline_duration', locale)}: <span className="text-slate-200">{phase.durationDays}{t('days_unit', locale)}</span></div>
                  <div className="text-slate-400">{t('remaining_days', locale)}: <span className="text-amber-400 font-bold">{phase.remainingDays}{t('days_unit', locale)}</span></div>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">{t('phase_gate_progress', locale)}:</span>
                  <span className="text-amber-300 font-bold">{phase.progress}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isCompleted ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-500 to-emerald-400'
                    }`}
                    style={{ width: `${phase.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    {t('gate_inspection_criteria', locale)}:
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{t('gate_pass_required', locale)}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                  <div className={`p-2.5 rounded border flex items-center justify-between ${
                    h100Pass ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4" />
                      <span>{t('h100_tensor_core', locale)}</span>
                    </div>
                    <span>{playerFac.computeH100.toLocaleString()} / {phase.gateRequirements.minH100.toLocaleString()} {t('gpu_units', locale)}</span>
                  </div>

                  <div className={`p-2.5 rounded border flex items-center justify-between ${
                    blackwellPass ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4" />
                      <span>{t('blackwell_gpu', locale)}</span>
                    </div>
                    <span>{playerFac.computeBlackwell.toLocaleString()} / {phase.gateRequirements.minBlackwell.toLocaleString()} {t('gpu_units', locale)}</span>
                  </div>
                </div>

                {(isGateReview || (isInProgress && phase.progress >= 90)) && (
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        const res = passWaterfallGate(phase.id);
                        if (res.success) playSound('gate_passed');
                        else playSound('risk_warning');
                      }}
                      className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-xs rounded-lg shadow-lg shadow-emerald-500/20 transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Award className="w-4 h-4" />
                      <span>{t('pass_waterfall_gate', locale)}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

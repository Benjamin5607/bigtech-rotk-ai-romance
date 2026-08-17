import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import {
  Coins,
  Cpu,
  Flame,
  ShieldCheck,
  TrendingUp,
  Activity,
  ShoppingCart,
  FastForward,
  AlertTriangle,
  Award,
  Layers,
  CheckCircle2,
  Lock,
  ArrowRight,
  Bot,
  HelpCircle,
  BookOpen
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { ART, FACTION_EMBLEMS } from '../../data/art';
import { FactionId } from '../../types/game';
import { t } from '../../i18n/dictionary';
import { scenarioTitle, scenarioStory, phaseName, phaseDesc, factionName } from '../../i18n/content';
import { AutoAssignModal } from '../common/AutoAssignModal';

export const CSuiteDashboard: React.FC = () => {
  const {
    locale,
    scenario,
    factions,
    playerFactionId,
    officers,
    logs,
    setViewMode,
    buyGPU,
    passWaterfallGate
  } = useGameStore();

  const [gpuType, setGpuType] = useState<'H100' | 'Blackwell'>('Blackwell');
  const [gpuQty, setGpuTypeQty] = useState<number>(5000);
  const [showGpuModal, setShowGpuModal] = useState(false);
  const [showAutoAssignModal, setShowAutoAssignModal] = useState(false);

  const playerFac = factions[playerFactionId];
  const activePhase = scenario.phases.find(p => p.status === 'in_progress' || p.status === 'gate_review') || scenario.phases[0];

  // Count my faction officers
  const myOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId);

  const handleBuyGpuSubmit = () => {
    const costPerGpu = gpuType === 'Blackwell' ? 0.04 : 0.025; // $40k for Blackwell, $25k for H100 in $M
    const totalCostM = Math.round(gpuQty * costPerGpu);

    const success = buyGPU(gpuType, gpuQty, totalCostM);
    if (success) {
      playSound('victory');
      setShowGpuModal(false);
    } else {
      playSound('risk_warning');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome & Scenario Story Banner */}
      <div className="rotk-box p-6 rounded-xl relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${ART.warroom})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131a2a] via-[#131a2a]/90 to-transparent pointer-events-none" />
        <div className="absolute right-4 top-4 w-20 h-20 rounded-full overflow-hidden border border-amber-500/40 shadow-lg opacity-90 pointer-events-none">
          <img
            src={FACTION_EMBLEMS[playerFactionId as FactionId]}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold mb-1">
              <Layers className="w-4 h-4" />
              <span>{scenarioTitle(scenario, locale)}</span>
              <span className="text-slate-500">|</span>
              <span>{scenario.yearSpan}</span>
            </div>
            <h1 className="text-2xl font-black text-slate-100 mb-2">
              {playerFac ? factionName(playerFac, locale) : ''} {t('war_room_title', locale)}
            </h1>
            <p className="text-slate-300 text-xs leading-relaxed">
              {scenarioStory(scenario, locale)}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => {
                playSound('click');
                setShowAutoAssignModal(true);
              }}
              className="px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs rounded-lg flex items-center gap-1.5 transition cursor-pointer"
              title={locale === 'ko' ? '전략 기준을 선택하여 장수를 과제에 자동 위임합니다' : 'Auto-assign officers using custom strategy'}
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>{locale === 'ko' ? '🤖 장수 과제 자동어사인 전략' : '🤖 Auto Assign Tasks Strategy'}</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setShowGpuModal(true);
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-lg shadow-lg shadow-amber-500/20 flex items-center gap-2 transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{t('gpu_bid', locale)}</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setViewMode('agile');
              }}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 font-semibold text-xs rounded-lg flex items-center gap-2 transition cursor-pointer"
            >
              <span>{t('sprint_board_link', locale)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core C-Suite KPI Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Runway Card */}
        <div className="rotk-box p-4 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>{t('capital_runway', locale)}</span>
            <Coins className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-amber-400 font-mono">
              ${playerFac?.capitalRunway?.toLocaleString()}M
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
              <span>{t('daily_burn', locale)}:</span>
              <span className="text-red-400 font-mono font-semibold">-${playerFac?.dailyBurnRate}k/day</span>
            </div>
          </div>
        </div>

        {/* Compute H100 / Blackwell Card */}
        <div className="rotk-box p-4 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>{t('gpu_cluster', locale)}</span>
            <Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-2xl font-black text-cyan-300">
                {playerFac?.computeH100?.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400">H100</span>
            </div>
            <div className="text-[11px] text-purple-300 font-mono mt-1 flex items-center justify-between">
              <span>{t('blackwell_next_gen', locale)}:</span>
              <span className="font-bold">{playerFac?.computeBlackwell?.toLocaleString()} {t('gpu_units', locale)}</span>
            </div>
          </div>
        </div>

        {/* Market Share & Power Card */}
        <div className="rotk-box p-4 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>{t('market_share', locale)}</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {playerFac?.marketShare}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
              <span>{t('datacenter_power', locale)}:</span>
              <span className="text-emerald-300 font-mono font-semibold">{playerFac?.powerCapacityGW} GW</span>
            </div>
          </div>
        </div>

        {/* SLA & Technical Debt Card */}
        <div className="rotk-box p-4 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span>{t('sla_tech_debt', locale)}</span>
            <ShieldCheck className="w-4 h-4 text-rose-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100 font-mono">
              {playerFac?.slaRate}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
              <span>{t('tech_debt', locale)} (Tech Debt):</span>
              <span className={`font-mono font-semibold ${playerFac?.techDebt > 40 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {playerFac?.techDebt} / 100
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Grid: Macro Waterfall Phase Active Status + Factions Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Waterfall Phase Widget (2 cols) */}
        <div className="lg:col-span-2 rotk-box p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <h2 className="font-bold text-slate-100 text-sm">{t('waterfall_phase_status', locale)}</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playSound('click');
                  useGameStore.getState().autoConfigureRaciMatrix();
                  useGameStore.getState().autoStationCityGarrisons();
                }}
                className="px-2.5 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-[11px] font-bold rounded flex items-center gap-1 transition"
                title={locale === 'ko' ? 'RACI 매트릭스 및 도성 수비대를 자동으로 편성합니다' : 'Auto-configure RACI & garrisons'}
              >
                <Bot className="w-3.5 h-3.5" />
                <span>{locale === 'ko' ? '조직/내정 자동편성' : 'Auto RACI/Garrison'}</span>
              </button>

              <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-mono font-bold ${
                activePhase.status === 'gate_review' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 animate-pulse' : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
              }`}>
                {activePhase.status === 'gate_review' ? t('gate_review_waiting', locale) : t('phase_in_progress', locale)}
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-amber-300">{phaseName(activePhase, scenario.id, locale)}</span>
              <span className="font-mono text-slate-400">{t('remaining_days', locale)}: {activePhase.remainingDays}{t('days_unit', locale)} / {t('progress_pct', locale)}: {activePhase.progress}%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-3 border border-slate-800 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-500"
                style={{ width: `${activePhase.progress}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">{phaseDesc(activePhase, scenario.id, locale)}</p>
          </div>

          {/* Gate Requirements Checklist */}
          <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-300 mb-2">{t('gate_checklist', locale)}:</div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                {playerFac.computeH100 >= activePhase.gateRequirements.minH100 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                )}
                <span>H100: {playerFac.computeH100.toLocaleString()} / {activePhase.gateRequirements.minH100.toLocaleString()} {t('gpu_units', locale)}</span>
              </div>

              <div className="flex items-center gap-2">
                {playerFac.computeBlackwell >= activePhase.gateRequirements.minBlackwell ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                )}
                <span>Blackwell: {playerFac.computeBlackwell.toLocaleString()} / {activePhase.gateRequirements.minBlackwell.toLocaleString()} {t('gpu_units', locale)}</span>
              </div>
            </div>

            {activePhase.status === 'gate_review' && (
              <div className="pt-2">
                <button
                  onClick={() => {
                    const res = passWaterfallGate(activePhase.id);
                    if (res.success) playSound('gate_passed');
                    else playSound('risk_warning');
                  }}
                  className="w-full py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs rounded-lg transition"
                >
                  {t('pass_gate_request', locale)}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* BigTech Factions Market Share Leaderboard */}
        <div className="rotk-box p-5 rounded-xl space-y-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Award className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-slate-100 text-sm">{t('bigtech_market_share', locale)}</h2>
          </div>

          <div className="space-y-3">
            {Object.values(factions).map(fac => (
              <div
                key={fac.id}
                className={`p-3 rounded-lg border transition ${
                  fac.isBankrupt
                    ? 'bg-rose-950/20 border-rose-900/50 opacity-60'
                    : fac.id === playerFactionId
                    ? 'bg-amber-500/10 border-amber-500/50'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <div className="flex items-center gap-2">
                    <img
                      src={FACTION_EMBLEMS[fac.id]}
                      alt=""
                      className="w-7 h-7 rounded-full object-cover border border-slate-700 grayscale-[0.5]"
                    />
                    <span style={{ color: fac.isBankrupt ? '#94a3b8' : fac.color }}>{factionName(fac, locale)}</span>
                    {fac.id === playerFactionId && (
                      <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-1.5 rounded">{t('player', locale)}</span>
                    )}
                    {fac.isBankrupt && (
                      <span className="text-[10px] bg-rose-500/20 text-rose-400 font-bold px-1.5 rounded border border-rose-500/40">
                        {locale === 'ko' ? '💥 파산/부도' : '💥 BANKRUPT'}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-slate-200">{fac.isBankrupt ? '0%' : `${fac.marketShare}%`}</span>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${fac.isBankrupt ? 0 : fac.marketShare}%`, backgroundColor: fac.isBankrupt ? '#475569' : fac.color }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-1.5 pt-1 border-t border-slate-800/60">
                  <span>Runway: <b className={fac.isBankrupt ? 'text-rose-400 font-bold' : 'text-amber-300'}>${Math.round(fac.capitalRunway)}M</b></span>
                  <span>GPUs: <b className="text-cyan-300">{(fac.computeH100 + fac.computeBlackwell * 2).toLocaleString()}</b></span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-950 p-2.5 rounded border border-slate-800/80">
            {t('total_officers_label', locale)}: <span className="text-amber-400 font-bold font-mono">650{t('officers_count_suffix', locale)}</span> {t('my_faction_officers', locale)} <span className="text-emerald-400 font-bold font-mono">{myOfficers.length}{t('officers_count_suffix', locale)}</span>
          </div>
        </div>
      </div>

      {/* Live Game Event Stream Feed */}
      <div className="rotk-box p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h2 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {t('live_feed', locale)}
          </h2>
          <span className="text-[11px] text-slate-500 font-mono">{t('recent_logs', locale).replace('{n}', String(logs.length))}</span>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs max-h-48 overflow-y-auto space-y-1.5">
          {logs.map(log => (
            <div key={log.id} className="flex items-start gap-3 border-b border-slate-900/60 pb-1">
              <span className="text-slate-500 shrink-0 text-[10px]">{log.timestamp}</span>
              <span className={`leading-relaxed ${
                log.type === 'danger' ? 'text-rose-400 font-bold' :
                log.type === 'warning' ? 'text-amber-300' :
                log.type === 'success' ? 'text-emerald-300' : 'text-slate-300'
              }`}>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* GPU Quick Purchase Modal */}
      {showGpuModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rotk-box max-w-md w-full p-6 rounded-2xl border-amber-500/50 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-lg text-amber-400 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                {t('gpu_bid_contract', locale)}
              </h3>
              <button
                onClick={() => setShowGpuModal(false)}
                className="text-slate-400 hover:text-slate-100 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">{t('gpu_chipset', locale)}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setGpuType('Blackwell')}
                    className={`py-2 rounded border font-bold transition ${
                      gpuType === 'Blackwell'
                        ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {t('blackwell_price', locale)}
                  </button>
                  <button
                    onClick={() => setGpuType('H100')}
                    className={`py-2 rounded border font-bold transition ${
                      gpuType === 'H100'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {t('h100_price', locale)}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">{t('purchase_qty', locale)}</label>
                <input
                  type="number"
                  step={1000}
                  min={1000}
                  max={50000}
                  value={gpuQty}
                  onChange={(e) => setGpuTypeQty(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1 font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>{t('estimated_cost', locale)}:</span>
                  <span className="text-amber-400 font-bold">
                    ${Math.round(gpuQty * (gpuType === 'Blackwell' ? 0.04 : 0.025))}M
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>{t('current_runway', locale)}:</span>
                  <span className="text-slate-200">${playerFac.capitalRunway.toLocaleString()}M</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowGpuModal(false)}
                className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-semibold text-xs transition"
              >
                {t('cancel', locale)}
              </button>
              <button
                onClick={handleBuyGpuSubmit}
                className="flex-1 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded text-xs transition"
              >
                {t('confirm_contract', locale)}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Auto Assign Modal */}
      <AutoAssignModal
        isOpen={showAutoAssignModal}
        onClose={() => setShowAutoAssignModal(false)}
      />
    </div>
  );
};

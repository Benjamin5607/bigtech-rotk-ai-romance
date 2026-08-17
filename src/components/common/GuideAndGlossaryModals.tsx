import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { HelpCircle, BookMarked, Sparkles, CheckCircle2, ShieldAlert, Cpu, ArrowRight, Bot, X } from 'lucide-react';
import { playSound } from '../../utils/soundEngine';

export const GuideAndGlossaryModals: React.FC = () => {
  const {
    locale,
    showGuideModal,
    showGlossaryModal,
    setShowGuideModal,
    setShowGlossaryModal,
    autoAssignOfficersToTasks,
    autoConfigureRaciMatrix,
    autoStationCityGarrisons,
    setViewMode,
    togglePause,
    isPaused
  } = useGameStore();

  if (!showGuideModal && !showGlossaryModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      {showGuideModal && (
        <div className="rotk-box max-w-2xl w-full p-6 rounded-2xl border-amber-500/50 space-y-5 text-xs text-slate-200 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-black text-amber-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              {locale === 'ko' ? '🎮 일반 유저 초빠른 승리 가이드 (3단계)' : '🎮 Fast-Track Beginner Guide'}
            </h2>
            <button
              onClick={() => setShowGuideModal(false)}
              className="text-slate-400 hover:text-slate-100 p-1 font-bold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-xl space-y-1">
              <div className="font-bold text-amber-300 text-sm">
                {locale === 'ko' ? '목표: 워터폴 게이트(Phase 1~3)를 통과해 최종 승리' : 'Goal: Pass Waterfall Gates (Phases 1-3) to Win'}
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {locale === 'ko'
                  ? 'IT 전문 용어(RACI, DMAIC)를 다 몰라도 괜찮습니다! AI 참모 위임 버튼만 누르면 핵심 관리가 자동 처리됩니다.'
                  : 'No need to master heavy PM acronyms! Use AI Advisor buttons to auto-manage key workflows.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-[10px]">1</span>
                  <span>{locale === 'ko' ? '1. 장수 자동 배치' : '1. Auto Assign'}</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {locale === 'ko'
                    ? '상황실의 [🤖 장수 과제 자동위임]을 눌러 능력치가 높은 장수를 업무에 넣으세요.'
                    : 'Click [Auto Assign] in War Room to assign top officers to tasks.'}
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="font-bold text-cyan-400 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-[10px]">2</span>
                  <span>{locale === 'ko' ? '2. GPU 수급' : '2. Buy GPUs'}</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {locale === 'ko'
                    ? '[GPU 입찰]로 게이트 요구 조건만큼 H100 / Blackwell을 확보하세요.'
                    : 'Use [GPU Bid] to reach the required H100 and Blackwell count.'}
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="font-bold text-purple-400 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-[10px]">3</span>
                  <span>{locale === 'ko' ? '3. 게이트 통과' : '3. Pass Gate'}</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {locale === 'ko'
                    ? '진척도 95%+ 달성 시 [게이트 통과 승인] 버튼을 눌러 다음 단계로 진격!'
                    : 'When progress hits 95%+, click [Approve Gate] to advance!'}
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="font-bold text-slate-200">{locale === 'ko' ? '⚡ 원클릭 AI 참모 케어' : '⚡ One-Click AI Care'}</div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    playSound('click');
                    autoAssignOfficersToTasks();
                  }}
                  className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{locale === 'ko' ? '과제 자동위임 실행' : 'Run Auto Task Assign'}</span>
                </button>

                <button
                  onClick={() => {
                    playSound('click');
                    autoConfigureRaciMatrix();
                    autoStationCityGarrisons();
                  }}
                  className="px-3 py-1.5 bg-purple-500 text-slate-950 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{locale === 'ko' ? '조직/내정 자동편성' : 'Run Auto RACI & Garrison'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-800">
            <button
              onClick={() => {
                playSound('click');
                setShowGuideModal(false);
                if (isPaused) togglePause();
              }}
              className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs"
            >
              {locale === 'ko' ? '알겠습니다! 게임 시작' : 'Got it! Start Playing'}
            </button>
          </div>
        </div>
      )}

      {showGlossaryModal && (
        <div className="rotk-box max-w-2xl w-full p-6 rounded-2xl border-cyan-500/50 space-y-5 text-xs text-slate-200 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-black text-cyan-400 flex items-center gap-2">
              <BookMarked className="w-5 h-5" />
              {locale === 'ko' ? '📖 빅테크 PM 핵심 용어 해설' : '📖 BigTech PM Glossary'}
            </h2>
            <button
              onClick={() => setShowGlossaryModal(false)}
              className="text-slate-400 hover:text-slate-100 p-1 font-bold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="font-bold text-amber-400">RACI 매트릭스 (RACI Matrix)</div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {locale === 'ko'
                  ? 'R(실행 책임자), A(최종 의사결정자 - 1명 필수), C(자문), I(보고). 장수에게 역할을 지정해 프로젝트 혼선을 막습니다.'
                  : 'R(Responsible), A(Accountable - 1 required), C(Consulted), I(Informed). Assign roles to avoid project confusion.'}
              </p>
            </div>

            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="font-bold text-emerald-400">워터폴 게이트 (Waterfall Phase Gate)</div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {locale === 'ko'
                  ? '단계별 마일스톤 검수. 일정 진척도와 GPU 수급 수량을 만족해야 다음 단계로 나아갑니다.'
                  : 'Phase milestones. You must meet progress % and GPU requirements to advance to the next phase.'}
              </p>
            </div>

            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="font-bold text-cyan-400">DMAIC (Lean Six Sigma)</div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {locale === 'ko'
                  ? 'Define(정의) → Measure(측정) → Analyze(분석) → Improve(개선) → Control(관리). 공정 품질을 끌어올리는 개선 주기입니다.'
                  : 'Define → Measure → Analyze → Improve → Control. Process improvement cycle to raise quality.'}
              </p>
            </div>

            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="font-bold text-purple-400">RTO / RPO (위기 대응)</div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {locale === 'ko'
                  ? 'RTO(복구 목표 시간), RPO(데이터 복구 시점 목표). 돌발 장애 발생 시 데이터 손실과 가동 중단을 최단 시간으로 막아냅니다.'
                  : 'RTO (Recovery Time Objective), RPO (Recovery Point Objective). Target metrics to minimize outage and data loss.'}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-800">
            <button
              onClick={() => setShowGlossaryModal(false)}
              className="px-4 py-2 bg-slate-800 text-slate-200 font-bold rounded-lg text-xs hover:bg-slate-700"
            >
              {locale === 'ko' ? '닫기' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

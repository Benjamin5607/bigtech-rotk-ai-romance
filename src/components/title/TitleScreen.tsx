import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ART, SCENARIO_ART, FACTION_EMBLEMS, GALLERY_OFFICER_IDS, KEY_PORTRAITS } from '../../data/art';
import { SCENARIOS } from '../../data/scenarios';
import { ScenarioId } from '../../types/game';
import { playSound } from '../../utils/soundEngine';
import { Sword, Play, ChevronRight } from 'lucide-react';
import { playBgm } from '../../utils/bgmEngine';
import { scenarioTitle, scenarioSubtitle, scenarioStory } from '../../i18n/content';

interface TitleScreenProps {
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  const { locale, setLocale, selectScenario, officers } = useGameStore();
  const [selected, setSelected] = useState<ScenarioId>('scenario_1_2024');
  const [step, setStep] = useState<'splash' | 'scenario'>('splash');

  React.useEffect(() => {
    playBgm('title', 0.3);
  }, []);

  const selectedScenario = SCENARIOS.find(s => s.id === selected)!;

  const startGame = () => {
    playSound('victory');
    selectScenario(selected);
    onStart();
  };

  if (step === 'splash') {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${ART.splash})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/70 to-[#0b0f19]/25" />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-12 px-6 text-center">
          <div className="mb-auto mt-14 flex flex-col items-center gap-3">
            <img src={ART.icon} alt="" className="w-20 h-20 rounded-2xl border border-amber-500/50 shadow-2xl shadow-amber-500/20 object-cover" />
            <div className="flex items-center gap-2 text-amber-400/90 text-xs font-mono tracking-[0.35em] uppercase mt-2">
              <Sword className="w-4 h-4" />
              <span>2024 — 2026 · The Great AI Upheaval</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-50 rotk-glow">
              {locale === 'ko' ? '빅테크 삼국지' : 'BigTech Romance'}
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-amber-400">
              {locale === 'ko' ? 'AI 연의' : 'of the Three Kingdoms: AI'}
            </h2>

            {/* Officer gallery strip */}
            <div className="flex items-end justify-center gap-[-8px] mt-6 -space-x-3">
              {GALLERY_OFFICER_IDS.map(id => (
                <div
                  key={id}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 border-amber-500/40 shadow-lg hover:scale-110 hover:z-10 transition origin-bottom"
                  title={officers[id]?.name}
                >
                  <img src={KEY_PORTRAITS[id]} alt="" className="w-full h-full object-cover object-top" />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              {locale === 'ko' ? '650명 장수 · 하이브리드 PM · RACI · 위기대응' : '650 Officers · Hybrid PM · RACI · Crisis Playbooks'}
            </p>
          </div>

          <div className="flex gap-2 mb-5">
            <button
              onClick={() => { playSound('click'); setLocale('ko'); }}
              className={`px-4 py-2 rounded-lg text-xs font-bold border ${locale === 'ko' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900/80 text-slate-300 border-slate-700'}`}
            >
              한국어
            </button>
            <button
              onClick={() => { playSound('click'); setLocale('en'); }}
              className={`px-4 py-2 rounded-lg text-xs font-bold border ${locale === 'en' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900/80 text-slate-300 border-slate-700'}`}
            >
              English
            </button>
          </div>

          <button
            onClick={() => { playSound('click'); setStep('scenario'); }}
            className="w-full max-w-md py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            {locale === 'ko' ? '캠페인 선택' : 'Select Campaign'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#0b0f19]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-all duration-500"
        style={{ backgroundImage: `url(${SCENARIO_ART[selected]})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/92 to-[#0b0f19]/70" />

      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 py-8 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-amber-400">
              {locale === 'ko' ? '시나리오 선택' : 'Choose Scenario'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {locale === 'ko' ? '2024~2026 AI 대격변 캠페인' : '2024–2026 AI Upheaval Campaigns'}
            </p>
          </div>
          <button
            onClick={() => { playSound('click'); setStep('splash'); }}
            className="text-xs text-slate-400 hover:text-slate-200 px-3 py-1.5 border border-slate-700 rounded-lg"
          >
            ← {locale === 'ko' ? '타이틀' : 'Title'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start">
          {SCENARIOS.map(s => {
            const isSel = selected === s.id;
            return (
              <button
                key={s.id}
                onClick={() => { playSound('click'); setSelected(s.id); }}
                className={`text-left rounded-xl overflow-hidden border transition group ${
                  isSel ? 'border-amber-500 ring-2 ring-amber-500/40' : 'border-slate-800 hover:border-amber-500/40'
                }`}
              >
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={SCENARIO_ART[s.id]}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-amber-300 bg-black/50 px-2 py-0.5 rounded">
                      {s.yearSpan}
                    </span>
                    <img
                      src={FACTION_EMBLEMS[s.playerFactionId]}
                      alt=""
                      className="w-8 h-8 rounded-full border border-amber-500/40 object-cover"
                    />
                  </div>
                </div>
                <div className="p-3 bg-slate-950/90">
                  <div className="font-bold text-sm text-slate-100 line-clamp-1">{scenarioTitle(s, locale)}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{scenarioSubtitle(s, locale)}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rotk-box p-4 rounded-xl flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="text-amber-400 font-bold text-sm">{scenarioTitle(selectedScenario, locale)}</div>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed line-clamp-2">
              {scenarioStory(selectedScenario, locale)}
            </p>
          </div>
          <button
            onClick={startGame}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-lg flex items-center gap-2 shrink-0"
          >
            <Play className="w-5 h-5 fill-current" />
            {locale === 'ko' ? '이 시나리오로 시작' : 'Start This Scenario'}
          </button>
        </div>
      </div>
    </div>
  );
};

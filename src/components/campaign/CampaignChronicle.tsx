import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { t } from '../../i18n/dictionary';
import { ART, getOfficerPortrait, getOfficerPortraitFallback } from '../../data/art';
import { CampaignChapter } from '../../types/game';
import { BookOpen, CheckCircle, Lock, Scroll, Gift } from 'lucide-react';
import { playSound } from '../../utils/soundEngine';

function isUnlocked(chapters: CampaignChapter[], condition: string): boolean {
  if (condition === 'scenario_start') return true;
  if (condition.startsWith('complete_chapter:')) {
    const reqId = condition.replace('complete_chapter:', '');
    return chapters.find(c => c.id === reqId)?.completed ?? false;
  }
  return true;
}

export const CampaignChronicle: React.FC = () => {
  const { locale, chapters, currentScenarioId, officers, completeChapter } = useGameStore();
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const scenarioChapters = chapters
    .filter(c => c.scenarioId === currentScenarioId)
    .sort((a, b) => a.index - b.index);

  const activeChapter = scenarioChapters.find(c => c.id === activeChapterId);
  const completedCount = scenarioChapters.filter(c => c.completed).length;

  const handleRead = (chapterId: string) => {
    playSound('click');
    setActiveChapterId(chapterId);
  };

  const handleComplete = () => {
    if (!activeChapter) return;
    playSound('task_complete');
    completeChapter(activeChapter.id);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            {t('campaign_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1">{t('campaign_subtitle', locale)}</p>
        </div>
        <div className="text-xs font-mono text-slate-400">
          {t('campaign_progress', locale)}: {completedCount}/{scenarioChapters.length}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chapter list */}
        <div className="rotk-box p-4 rounded-xl space-y-2 max-h-[600px] overflow-y-auto">
          {scenarioChapters.map(ch => {
            const unlocked = isUnlocked(scenarioChapters, ch.unlockCondition);
            const isActive = ch.id === activeChapterId;
            return (
              <button
                key={ch.id}
                onClick={() => unlocked && handleRead(ch.id)}
                disabled={!unlocked}
                className={`w-full text-left p-3 rounded-lg border transition flex items-start gap-3 ${
                  isActive
                    ? 'border-amber-500 bg-amber-500/10'
                    : unlocked
                      ? 'border-slate-700 hover:border-slate-500 bg-slate-950/50'
                      : 'border-slate-800 bg-slate-950/30 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {ch.completed ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  ) : unlocked ? (
                    <Scroll className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-600" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-500 font-mono">
                    {t('campaign_chapter', locale)} {ch.index}
                  </div>
                  <div className="text-xs font-bold text-slate-200 truncate">
                    {locale === 'ko' ? ch.title : ch.titleEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Narrative reader */}
        <div className="lg:col-span-2 rotk-box p-0 rounded-xl overflow-hidden">
          {activeChapter ? (
            <>
              <div className="relative h-48 bg-slate-950">
                <img
                  src={activeChapter.openingCg || ART.chapterOpening}
                  alt=""
                  className="w-full h-full object-cover opacity-70"
                  onError={e => {
                    (e.target as HTMLImageElement).src = ART.warroom;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="text-lg font-black text-amber-300">
                    {locale === 'ko' ? activeChapter.title : activeChapter.titleEn}
                  </h2>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {/* Speakers */}
                {activeChapter.speakerIds.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {activeChapter.speakerIds.map(sid => {
                      const off = officers[sid];
                      if (!off) return null;
                      return (
                        <div key={sid} className="flex items-center gap-2 bg-slate-950 px-2 py-1 rounded-lg">
                          <img
                            src={getOfficerPortrait(sid, off.role)}
                            alt=""
                            className="w-8 h-8 rounded-full object-cover border border-slate-700"
                            onError={e => {
                              const fb = getOfficerPortraitFallback(sid);
                              if (fb) (e.target as HTMLImageElement).src = fb;
                            }}
                          />
                          <span className="text-[10px] text-slate-300">{off.rotkOriginalName}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line font-serif">
                  {locale === 'ko' ? activeChapter.narrative : activeChapter.narrativeEn}
                </div>

                {/* Rewards preview */}
                <div className="flex flex-wrap gap-2 text-[10px]">
                  {activeChapter.rewards.runway && (
                    <span className="bg-amber-900/40 text-amber-300 px-2 py-1 rounded flex items-center gap-1">
                      <Gift className="w-3 h-3" /> +${activeChapter.rewards.runway}M
                    </span>
                  )}
                  {activeChapter.rewards.fame && (
                    <span className="bg-purple-900/40 text-purple-300 px-2 py-1 rounded">
                      +{activeChapter.rewards.fame} {t('reward_fame', locale)}
                    </span>
                  )}
                  {activeChapter.rewards.h100 && (
                    <span className="bg-cyan-900/40 text-cyan-300 px-2 py-1 rounded">
                      +{activeChapter.rewards.h100} H100
                    </span>
                  )}
                  {activeChapter.rewards.blackwell && (
                    <span className="bg-violet-900/40 text-violet-300 px-2 py-1 rounded">
                      +{activeChapter.rewards.blackwell} Blackwell
                    </span>
                  )}
                  {activeChapter.rewards.development && (
                    <span className="bg-emerald-900/40 text-emerald-300 px-2 py-1 rounded">
                      +{activeChapter.rewards.development} {t('city_development', locale)}
                    </span>
                  )}
                </div>

                {!activeChapter.completed && (
                  <button
                    onClick={handleComplete}
                    disabled={!isUnlocked(scenarioChapters, activeChapter.unlockCondition)}
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black text-xs rounded-xl transition disabled:opacity-40"
                  >
                    {t('campaign_complete', locale)}
                  </button>
                )}
                {activeChapter.completed && (
                  <div className="text-center text-emerald-400 text-xs font-bold flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    {t('campaign_completed', locale)}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-slate-500 text-xs">
              <Scroll className="w-10 h-10 mb-3 opacity-30" />
              {t('campaign_select_chapter', locale)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

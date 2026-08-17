import React from 'react';
import { useGameStore, ViewMode } from '../../store/useGameStore';
import { SCENARIOS } from '../../data/scenarios';
import { t } from '../../i18n/dictionary';
import { scenarioTitle, factionName, factionAlias } from '../../i18n/content';
import {
  Play,
  Pause,
  FastForward,
  LayoutDashboard,
  Users,
  GitCommit,
  Kanban,
  Globe,
  Coins,
  Cpu,
  ShieldAlert,
  Flame,
  Volume2,
  VolumeX,
  Network,
  Languages,
  Map,
  BookOpen,
  HelpCircle,
  BookMarked
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { FACTION_EMBLEMS } from '../../data/art';
import { FactionId } from '../../types/game';

export const HeaderNav: React.FC = () => {
  const {
    locale,
    setLocale,
    scenario,
    factions,
    playerFactionId,
    currentDate,
    gameDay,
    sprintNumber,
    dayInSprint,
    isPaused,
    gameSpeed,
    viewMode,
    togglePause,
    setGameSpeed,
    setViewMode,
    difficultyMode,
    setDifficultyMode,
    setShowGuideModal,
    setShowGlossaryModal,
    advanceSprint,
    selectScenario
  } = useGameStore();

  const [muted, setMuted] = React.useState(false);
  const playerFac = factions[playerFactionId];

  const handleModeChange = (mode: ViewMode) => {
    playSound('click');
    setViewMode(mode);
  };

  const navBtn = (mode: ViewMode, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => handleModeChange(mode)}
      className={`flex items-center gap-2 px-3 py-2.5 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
        viewMode === mode
          ? 'border-amber-500 text-amber-400 bg-amber-500/10'
          : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <header className="bg-slate-900/90 border-b border-amber-500/30 backdrop-blur-md sticky top-0 z-40 text-xs text-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <img
              src={FACTION_EMBLEMS[playerFactionId as FactionId]}
              alt=""
              className="w-9 h-9 rounded-full object-cover border border-amber-500/40"
            />
            <div>
              <div className="font-bold text-amber-400 text-sm">{playerFac ? factionName(playerFac, locale) : ''}</div>
              <div className="text-[10px] text-slate-400">{playerFac ? factionAlias(playerFac, locale) : ''}</div>
            </div>
          </div>

          <select
            value={scenario.id}
            onChange={e => {
              playSound('click');
              selectScenario(e.target.value as any);
            }}
            className="bg-slate-800 text-amber-300 font-semibold text-xs border border-amber-500/40 rounded px-2 py-1.5 focus:outline-none cursor-pointer max-w-[280px]"
          >
            {SCENARIOS.map(s => (
              <option key={s.id} value={s.id}>
                {scenarioTitle(s, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 bg-slate-950/60 px-4 py-1.5 rounded-full border border-slate-800 font-mono">
          <div className="flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">{t('runway', locale)}:</span>
            <span className={`font-bold ${playerFac?.capitalRunway < 500 ? 'text-red-400 animate-pulse' : 'text-amber-400'}`}>
              ${playerFac?.capitalRunway?.toLocaleString()}M
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-cyan-300">{playerFac?.computeH100?.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-bold text-purple-300">{playerFac?.computeBlackwell?.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span className={`font-bold ${playerFac?.techDebt > 40 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {playerFac?.techDebt}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Difficulty mode selector */}
          <select
            value={difficultyMode}
            onChange={e => {
              playSound('click');
              setDifficultyMode(e.target.value as any);
            }}
            className="bg-slate-800 text-slate-200 text-[11px] font-bold border border-slate-700 rounded px-2 py-1 focus:outline-none cursor-pointer"
            title={locale === 'ko' ? '게임 난이도 선택' : 'Difficulty Mode'}
          >
            <option value="easy">{locale === 'ko' ? '🌱 입문 (쉬움)' : '🌱 Easy'}</option>
            <option value="normal">{locale === 'ko' ? '⚖️ 정통 (보통)' : '⚖️ Normal'}</option>
            <option value="hard">{locale === 'ko' ? '🔥 하드코어 (어려움)' : '🔥 Hard'}</option>
          </select>

          {/* Quick Guide & Glossary buttons */}
          <button
            onClick={() => {
              playSound('click');
              setShowGuideModal(true);
            }}
            className="px-2 py-1 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 rounded text-[11px] font-bold flex items-center gap-1 transition"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{locale === 'ko' ? '입문 가이드' : 'Guide'}</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setShowGlossaryModal(true);
            }}
            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded text-[11px] font-bold flex items-center gap-1 transition"
          >
            <BookMarked className="w-3.5 h-3.5 text-cyan-400" />
            <span>{locale === 'ko' ? 'PM 용어집' : 'Glossary'}</span>
          </button>

          {/* Language toggle */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <Languages className="w-3.5 h-3.5 text-amber-400 ml-1" />
            <button
              onClick={() => {
                playSound('click');
                setLocale('ko');
              }}
              className={`px-2 py-1 rounded text-[11px] font-bold ${
                locale === 'ko' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              KO
            </button>
            <button
              onClick={() => {
                playSound('click');
                setLocale('en');
              }}
              className={`px-2 py-1 rounded text-[11px] font-bold ${
                locale === 'en' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          <div className="text-right">
            <div className="font-mono text-amber-300 font-bold text-sm">
              {currentDate} (Day {gameDay})
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              Sprint {sprintNumber} ({dayInSprint}/10)
            </div>
          </div>

          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => {
                playSound('click');
                togglePause();
              }}
              className={`p-1.5 rounded transition ${
                isPaused ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-700 text-amber-400 hover:bg-slate-600'
              }`}
              title={isPaused ? t('resume', locale) : t('pause', locale)}
            >
              {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                playSound('click');
                setGameSpeed(gameSpeed === 1 ? 2 : gameSpeed === 2 ? 5 : 1);
              }}
              className="p-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 font-mono text-[11px] flex items-center gap-1"
            >
              <FastForward className="w-3.5 h-3.5 text-amber-400" />
              <span>{gameSpeed}x</span>
            </button>
            <button
              onClick={() => {
                playSound('click');
                advanceSprint();
              }}
              className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[10px] font-bold"
              title={locale === 'ko' ? '1스프린트(10일)를 빠르게 스킵합니다' : 'Fast forward 1 Sprint (10 days)'}
            >
              ⏩ +1 Sprint
            </button>
            <button
              onClick={() => setMuted(!muted)}
              className="p-1.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-300"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-slate-500" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-950/80 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-2 flex items-center gap-0.5 overflow-x-auto">
          {navBtn('csuite', <LayoutDashboard className="w-4 h-4" />, t('nav_csuite', locale))}
          {navBtn('officers', <Users className="w-4 h-4" />, t('nav_officers', locale))}
          {navBtn('waterfall', <GitCommit className="w-4 h-4" />, t('nav_waterfall', locale))}
          {navBtn('agile', <Kanban className="w-4 h-4" />, t('nav_agile', locale))}
          {navBtn('raci', <Network className="w-4 h-4" />, t('nav_raci', locale))}
          {navBtn('crisis', <ShieldAlert className="w-4 h-4" />, t('nav_crisis', locale))}
          {navBtn('tianxia', <Map className="w-4 h-4" />, t('nav_tianxia', locale))}
          {navBtn('campaign', <BookOpen className="w-4 h-4" />, t('nav_campaign', locale))}
          {navBtn('worldmap', <Globe className="w-4 h-4" />, t('nav_worldmap', locale))}
        </div>
      </div>
    </header>
  );
};

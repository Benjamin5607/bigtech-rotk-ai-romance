import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/useGameStore';
import { HeaderNav } from './components/layout/HeaderNav';
import { CSuiteDashboard } from './components/dashboard/CSuiteDashboard';
import { OfficerList } from './components/officers/OfficerList';
import { WaterfallRoadmap } from './components/waterfall/WaterfallRoadmap';
import { SprintBoard } from './components/agile/SprintBoard';
import { ComputeWorldMap } from './components/world/ComputeWorldMap';
import { TianxiaMap } from './components/world/TianxiaMap';
import { CampaignChronicle } from './components/campaign/CampaignChronicle';
import { RaciMatrix } from './components/pm/RaciMatrix';
import { CrisisPlaybookPanel } from './components/pm/CrisisPlaybookPanel';
import { EventModal } from './components/events/EventModal';
import { GuideAndGlossaryModals } from './components/common/GuideAndGlossaryModals';
import { TitleScreen } from './components/title/TitleScreen';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, AlertCircle } from 'lucide-react';
import { playSound } from './utils/soundEngine';
import { ART } from './data/art';
import { t } from './i18n/dictionary';

export const App: React.FC = () => {
  const [showTitle, setShowTitle] = useState(true);
  const {
    viewMode,
    isPaused,
    gameSpeed,
    gameStatus,
    advanceDay,
    resetGame,
    locale
  } = useGameStore();

  // Automatic Game Simulation Tick Loop
  useEffect(() => {
    if (isPaused || gameStatus !== 'playing') return;

    const intervalMs = Math.max(200, 1500 / gameSpeed);
    const timer = setInterval(() => {
      advanceDay();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, gameSpeed, gameStatus, advanceDay]);

  // Victory Confetti Effect
  useEffect(() => {
    if (gameStatus === 'victory') {
      playSound('victory');
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // confetti fallback
      }
    }
  }, [gameStatus]);

  if (showTitle) {
    return <TitleScreen onStart={() => setShowTitle(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans flex flex-col selection:bg-amber-500 selection:text-slate-950 relative">
      {/* Atmospheric war-room backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.12] bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${ART.warroom})` }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
      <HeaderNav />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {viewMode === 'csuite' && <CSuiteDashboard />}
        {viewMode === 'officers' && <OfficerList />}
        {viewMode === 'waterfall' && <WaterfallRoadmap />}
        {viewMode === 'agile' && <SprintBoard />}
        {viewMode === 'raci' && <RaciMatrix />}
        {viewMode === 'crisis' && <CrisisPlaybookPanel />}
        {viewMode === 'tianxia' && <TianxiaMap />}
        {viewMode === 'campaign' && <CampaignChronicle />}
        {viewMode === 'worldmap' && <ComputeWorldMap />}
      </main>

      <EventModal />
      <GuideAndGlossaryModals />

      {/* Victory Screen Overlay */}
      {gameStatus === 'victory' && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="rotk-box rotk-box-gold max-w-md w-full p-8 rounded-2xl text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-500/20 text-amber-400 border border-amber-500 flex items-center justify-center text-4xl shadow-xl">
              <Trophy className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-amber-400 rotk-glow">
                {t('victory_title', locale)}
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {t('victory_body', locale)}
              </p>
            </div>

            <button
              onClick={() => {
                playSound('click');
                resetGame();
              }}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('restart', locale)}</span>
            </button>
          </div>
        </div>
      )}

      {/* Game Over Screen Overlay */}
      {gameStatus === 'game_over' && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="rotk-box max-w-md w-full p-8 rounded-2xl text-center border-rose-500 space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-rose-500/20 text-rose-400 border border-rose-500 flex items-center justify-center text-4xl shadow-xl">
              <AlertCircle className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-rose-400">
                {t('gameover_title', locale)}
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {t('gameover_body', locale)}
              </p>
            </div>

            <button
              onClick={() => {
                playSound('click');
                resetGame();
              }}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-slate-100 font-bold text-xs rounded-xl shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('retry_simulation', locale)}</span>
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-800/80 py-4 text-center text-[11px] text-slate-500">
        {t('footer_copyright', locale)}
      </footer>
      </div>
    </div>
  );
};
export default App;

import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { AlertTriangle, MessageSquare, ArrowRight, BookOpen } from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { t } from '../../i18n/dictionary';
import {
  eventRotkName,
  eventAiName,
  eventDesc,
  eventImpact,
  eventOptLabel,
  eventOptDesc
} from '../../i18n/content';
import { ART, KEY_PORTRAITS } from '../../data/art';
import { OfficerPortrait } from '../common/OfficerPortrait';

const SPEAKER_FALLBACK: Record<string, string> = {
  'G.U. Guan': 'off_003',
  'W.X. Xun': 'off_009',
  'Y.M. Sima': 'off_008',
  'K.L. Zhuge': 'off_002',
  'J.J. Cho': 'off_001'
};

export const EventModal: React.FC = () => {
  const {
    activeEvent,
    resolveEventOption,
    crisisPlaybooks,
    activatePlaybookForEvent,
    locale,
    officers
  } = useGameStore();

  if (!activeEvent) return null;

  const linkedPlaybooks = crisisPlaybooks.filter(p => p.triggerEventId === activeEvent.id);
  const speakerId = SPEAKER_FALLBACK[activeEvent.speakerName];
  const speakerOfficer = speakerId ? officers[speakerId] : null;

  const handleSelectOption = (optionId: string) => {
    playSound('click');
    resolveEventOption(optionId);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="rotk-box rotk-box-gold max-w-2xl w-full p-0 rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative h-36 overflow-hidden">
          <img src={ART.crisis} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131a2a] via-[#131a2a]/50 to-transparent" />
          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-300 font-black text-sm drop-shadow">
              <AlertTriangle className="w-5 h-5 animate-bounce" />
              <span>{t('event_emergency_title', locale)}</span>
            </div>
            <span className="text-[10px] font-mono text-amber-300 bg-black/50 px-2 py-0.5 rounded border border-amber-500/30">
              {eventRotkName(activeEvent, locale)}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h2 className="text-xl font-black text-slate-100 rotk-glow">{eventAiName(activeEvent, locale)}</h2>
            <p className="text-xs text-amber-300/80 font-mono mt-1">{eventImpact(activeEvent, locale)}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start gap-4">
            {speakerOfficer ? (
              <OfficerPortrait officer={speakerOfficer} size="md" />
            ) : (
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-amber-500/40 shrink-0">
                <img
                  src={speakerId && KEY_PORTRAITS[speakerId] ? KEY_PORTRAITS[speakerId] : ART.crisis}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-amber-400 text-sm">{activeEvent.speakerName}</span>
                <span className="text-[10px] text-slate-400">({activeEvent.speakerRole})</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">&quot;{eventDesc(activeEvent, locale)}&quot;</p>
            </div>
          </div>

          {linkedPlaybooks.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                {t('crisis_activate', locale)}
              </div>
              {linkedPlaybooks.map(pb => (
                <button
                  key={pb.id}
                  onClick={() => {
                    playSound('gate_passed');
                    activatePlaybookForEvent(pb.id);
                  }}
                  className="w-full p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/40 text-left text-xs flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-emerald-300">
                      {locale === 'ko' ? pb.name : pb.nameEn}
                    </div>
                    <div className="text-slate-400 font-mono mt-0.5">
                      {pb.severity} · {pb.strategy} · {t('crisis_readiness', locale)} {pb.readinessScore}%
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </button>
              ))}
            </div>
          )}

          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>{t('csuite_response_options', locale)}</span>
            </div>

            <div className="space-y-2">
              {activeEvent.options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className="w-full p-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/80 text-left transition group space-y-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between font-bold text-xs text-slate-100 group-hover:text-amber-300">
                    <span>{eventOptLabel(activeEvent, opt, locale)}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400" />
                  </div>
                  <p className="text-[11px] text-slate-400">{eventOptDesc(activeEvent, opt, locale)}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

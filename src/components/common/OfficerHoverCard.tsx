import React, { useState } from 'react';
import type { Officer } from '../../types/game';
import type { Locale } from '../../i18n/dictionary';
import { t } from '../../i18n/dictionary';
import { OfficerPortrait } from './OfficerPortrait';

interface OfficerHoverCardProps {
  officer: Officer;
  locale: Locale;
  children: React.ReactNode;
  /** Align tooltip relative to trigger */
  align?: 'center' | 'left' | 'right';
  className?: string;
}

const STATS: { key: keyof Officer['stats']; labelKey: Parameters<typeof t>[0]; color: string }[] = [
  { key: 'architecture', labelKey: 'stat_architecture', color: 'bg-blue-400' },
  { key: 'promptFineTuning', labelKey: 'stat_prompt', color: 'bg-violet-400' },
  { key: 'infraCompute', labelKey: 'stat_infra', color: 'bg-emerald-400' },
  { key: 'sopDocs', labelKey: 'stat_sop', color: 'bg-amber-400' },
  { key: 'orgComm', labelKey: 'stat_org_comm', color: 'bg-rose-400' }
];

export const OfficerHoverCard: React.FC<OfficerHoverCardProps> = ({
  officer,
  locale,
  children,
  align = 'center',
  className = ''
}) => {
  const [open, setOpen] = useState(false);
  const alignCls =
    align === 'left' ? 'left-0' : align === 'right' ? 'right-0' : 'left-1/2 -translate-x-1/2';

  return (
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <div
          role="tooltip"
          className={`pointer-events-none absolute top-full mt-2 z-[60] w-56 rounded-xl border border-amber-500/40 bg-[#0f1624]/95 backdrop-blur-md shadow-2xl shadow-black/60 p-3 text-left ${alignCls}`}
        >
          <div className="flex items-start gap-2.5 mb-2.5">
            <OfficerPortrait officer={officer} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="font-bold text-slate-100 text-xs leading-snug truncate">{officer.name}</div>
              <div className="text-[10px] text-amber-400/90 mt-0.5">
                {locale === 'ko' ? '직책' : 'Role'}: {officer.role}
              </div>
              <div className="text-[10px] text-slate-500 truncate">{officer.rotkOriginalName}</div>
            </div>
          </div>

          <div className="space-y-1.5 mb-2">
            {STATS.map(s => (
              <div key={s.key} className="flex items-center gap-1.5 text-[10px]">
                <span className="text-slate-400 w-[72px] shrink-0 truncate">{t(s.labelKey, locale)}</span>
                <div className="flex-1 h-1.5 rounded-full bg-slate-900 overflow-hidden">
                  <div className={`${s.color} h-full rounded-full`} style={{ width: `${officer.stats[s.key]}%` }} />
                </div>
                <span className="font-mono text-slate-200 w-6 text-right">{officer.stats[s.key]}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-[10px] font-mono border-t border-slate-800 pt-2 text-slate-400">
            <span>
              {locale === 'ko' ? '충성' : 'Loyalty'}{' '}
              <span className="text-amber-300">{officer.loyalty}</span>
            </span>
            <span>
              {locale === 'ko' ? '체력' : 'Energy'}{' '}
              <span className="text-cyan-300">{officer.energy}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

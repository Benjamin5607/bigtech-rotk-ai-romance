import React from 'react';
import { Officer, OfficerBond } from '../../types/game';
import { OFFICER_LORE } from '../../data/officerLore';
import { getBondsForOfficer } from '../../data/bonds';
import { ScrollText, Link2 } from 'lucide-react';
import { Locale, t } from '../../i18n/dictionary';

const BOND_TYPE_LABELS: Record<OfficerBond['bondType'], { ko: string; en: string }> = {
  sworn: { ko: '의형제', en: 'Sworn Brothers' },
  rival: { ko: '라이벌', en: 'Rival' },
  mentor: { ko: '멘토', en: 'Mentor' },
  none: { ko: '인연', en: 'Affinity' }
};

interface OfficerChronicleProps {
  officer: Officer;
  bonds: OfficerBond[];
  officers: Record<string, Officer>;
  locale: Locale;
}

export const OfficerChronicle: React.FC<OfficerChronicleProps> = ({
  officer,
  bonds,
  officers,
  locale
}) => {
  const lore = OFFICER_LORE[officer.id];
  const officerBonds = getBondsForOfficer(bonds, officer.id);

  if (!lore && officerBonds.length === 0) {
    return (
      <p className="text-xs text-slate-500 italic bg-slate-950 p-3 rounded border border-slate-800">
        {t('chronicle_empty', locale)}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {lore && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-amber-400">
            <ScrollText className="w-4 h-4" />
            <h4 className="text-sm font-bold">{locale === 'ko' ? lore.titleKo : lore.titleEn}</h4>
          </div>
          <div className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded border border-slate-800 max-h-48 overflow-y-auto">
            {locale === 'ko' ? lore.epicKo : lore.epicEn}
          </div>
        </div>
      )}

      {officerBonds.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-cyan-400">
            <Link2 className="w-4 h-4" />
            <h4 className="text-sm font-bold">{t('bonds_title', locale)} ({officerBonds.length})</h4>
          </div>
          <ul className="space-y-1.5">
            {officerBonds.map((bond, idx) => {
              const otherId = bond.officerA === officer.id ? bond.officerB : bond.officerA;
              const other = officers[otherId];
              const label = BOND_TYPE_LABELS[bond.bondType];
              return (
                <li
                  key={`${bond.officerA}-${bond.officerB}-${idx}`}
                  className="flex items-center justify-between text-xs bg-slate-900 px-3 py-2 rounded border border-slate-800"
                >
                  <span className="text-slate-200 truncate">
                    {other?.rotkOriginalName ?? otherId}
                    <span className="text-slate-500 ml-1">({other?.name ?? '—'})</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0 ml-2">
                    <span className="text-[10px] text-amber-300/80">{locale === 'ko' ? label.ko : label.en}</span>
                    <span className="font-mono text-cyan-400">{bond.affinity}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

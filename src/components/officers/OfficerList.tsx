import React, { useState, useMemo } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Officer, FactionId } from '../../types/game';
import { OFFICER_TRAITS } from '../../data/traits';
import {
  Search,
  UserPlus,
  Users,
  ScrollText
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';
import { OfficerPortrait } from '../common/OfficerPortrait';
import { OfficerChronicle } from './OfficerChronicle';
import { t } from '../../i18n/dictionary';
import { factionName } from '../../i18n/content';

type SortKey = 'total' | 'arch' | 'prompt' | 'infra' | 'sop' | 'comm' | 'salary';

export const OfficerList: React.FC = () => {
  const {
    locale,
    officers,
    factions,
    playerFactionId,
    recruitOfficer,
    bonds
  } = useGameStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [factionFilter, setFactionFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortKey>('total');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);
  const [showChronicle, setShowChronicle] = useState(false);

  const pageSize = 20;

  const allOfficersList = useMemo(() => Object.values(officers), [officers]);

  // Filtering & Sorting logic
  const filteredOfficers = useMemo(() => {
    return allOfficersList.filter(off => {
      const matchSearch =
        off.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        off.rotkOriginalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        off.role.toLowerCase().includes(searchTerm.toLowerCase());

      const matchFaction =
        factionFilter === 'all' ? true :
        factionFilter === 'mine' ? off.factionId === playerFactionId :
        factionFilter === 'free' ? off.factionId === null :
        off.factionId === factionFilter;

      const matchRole = roleFilter === 'all' ? true : off.role === roleFilter;

      return matchSearch && matchFaction && matchRole;
    }).sort((a, b) => {
      const getStatTotal = (o: Officer) =>
        o.stats.architecture + o.stats.promptFineTuning + o.stats.infraCompute + o.stats.sopDocs + o.stats.orgComm;

      if (sortBy === 'total') return getStatTotal(b) - getStatTotal(a);
      if (sortBy === 'arch') return b.stats.architecture - a.stats.architecture;
      if (sortBy === 'prompt') return b.stats.promptFineTuning - a.stats.promptFineTuning;
      if (sortBy === 'infra') return b.stats.infraCompute - a.stats.infraCompute;
      if (sortBy === 'sop') return b.stats.sopDocs - a.stats.sopDocs;
      if (sortBy === 'comm') return b.stats.orgComm - a.stats.orgComm;
      if (sortBy === 'salary') return b.salary - a.salary;
      return 0;
    });
  }, [allOfficersList, searchTerm, factionFilter, roleFilter, sortBy, playerFactionId]);

  const totalPages = Math.ceil(filteredOfficers.length / pageSize);
  const paginatedOfficers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOfficers.slice(start, start + pageSize);
  }, [filteredOfficers, currentPage, pageSize]);

  const handleRecruit = (officer: Officer) => {
    playSound('click');
    const success = recruitOfficer(officer.id);
    if (success) {
      setSelectedOfficer(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Title & Stats Banner */}
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <Users className="w-5 h-5" />
            {t('officers_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1">
            {t('officers_subtitle', locale)}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800">
            {t('total_officers_count', locale)}: <span className="text-amber-400 font-bold">{allOfficersList.length}{t('officers_count_suffix', locale)}</span>
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800">
            {t('my_officers_count', locale)}: <span className="text-emerald-400 font-bold">
              {allOfficersList.filter(o => o.factionId === playerFactionId).length}{t('officers_count_suffix', locale)}
            </span>
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800">
            {t('search_results', locale)}: <span className="text-cyan-400 font-bold">{filteredOfficers.length}{t('officers_count_suffix', locale)}</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rotk-box p-4 rounded-xl flex flex-wrap items-center gap-3 text-xs">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder={t('search_officers', locale)}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Faction Filter */}
        <select
          value={factionFilter}
          onChange={(e) => {
            setFactionFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="all">{t('filter_all_factions', locale)}</option>
          <option value="mine">{t('filter_mine', locale)}</option>
          <option value="free">{t('free_agent', locale)}</option>
          <option value="openai_ms">{t('filter_openai_ms', locale)}</option>
          <option value="google_anthropic">{t('filter_google_anthropic', locale)}</option>
          <option value="meta_llama">{t('filter_meta_llama', locale)}</option>
          <option value="niche_startups">{t('filter_niche_startups', locale)}</option>
        </select>

        {/* Sort Filter */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
          className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-amber-300 font-semibold focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="total">{t('sort_total', locale)}</option>
          <option value="arch">{t('sort_arch', locale)}</option>
          <option value="prompt">{t('sort_prompt', locale)}</option>
          <option value="infra">{t('sort_infra', locale)}</option>
          <option value="sop">{t('sort_sop', locale)}</option>
          <option value="comm">{t('sort_comm', locale)}</option>
          <option value="salary">{t('sort_salary', locale)}</option>
        </select>
      </div>

      {/* Officers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {paginatedOfficers.map(off => {
          const totalStat = off.stats.architecture + off.stats.promptFineTuning + off.stats.infraCompute + off.stats.sopDocs + off.stats.orgComm;
          const isMine = off.factionId === playerFactionId;
          const facObj = off.factionId ? factions[off.factionId as FactionId] : null;

          return (
            <div
              key={off.id}
              onClick={() => {
                setSelectedOfficer(off);
                setShowChronicle(false);
              }}
              className={`rotk-box p-4 rounded-xl space-y-3 cursor-pointer transition hover:border-amber-500/70 hover:scale-[1.01] ${
                isMine ? 'border-amber-500/40 bg-amber-500/5' : ''
              }`}
            >
              {/* Header: Avatar, Name & ROTK Original */}
              <div className="flex items-start gap-3 border-b border-slate-800 pb-3">
                <OfficerPortrait officer={off} size="sm" />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-slate-100 text-sm truncate">{off.name}</span>
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                      {totalStat}
                    </span>
                  </div>

                  <div className="text-[11px] text-amber-300 font-semibold">{off.rotkOriginalName}</div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>{off.role}</span>
                    <span style={{ color: facObj?.color || '#94a3b8' }}>
                      {facObj ? factionName(facObj, locale).split(' ')[0] : t('unaffiliated', locale)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 5 Stats Progress Bars */}
              <div className="space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t('stat_architecture', locale)}:</span>
                  <div className="flex items-center gap-2 flex-1 max-w-[110px] ml-2">
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-400 h-full rounded-full" style={{ width: `${off.stats.architecture}%` }} />
                    </div>
                    <span className="font-mono text-slate-200 w-5 text-right">{off.stats.architecture}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t('stat_prompt', locale)}:</span>
                  <div className="flex items-center gap-2 flex-1 max-w-[110px] ml-2">
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${off.stats.promptFineTuning}%` }} />
                    </div>
                    <span className="font-mono text-slate-200 w-5 text-right">{off.stats.promptFineTuning}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t('stat_infra', locale)}:</span>
                  <div className="flex items-center gap-2 flex-1 max-w-[110px] ml-2">
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${off.stats.infraCompute}%` }} />
                    </div>
                    <span className="font-mono text-slate-200 w-5 text-right">{off.stats.infraCompute}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t('stat_sop', locale)}:</span>
                  <div className="flex items-center gap-2 flex-1 max-w-[110px] ml-2">
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-purple-400 h-full rounded-full" style={{ width: `${off.stats.sopDocs}%` }} />
                    </div>
                    <span className="font-mono text-slate-200 w-5 text-right">{off.stats.sopDocs}</span>
                  </div>
                </div>
              </div>

              {/* Traits Badges */}
              <div className="flex flex-wrap gap-1 pt-1">
                {off.traits.length > 0 ? (
                  off.traits.map(tKey => {
                    const trait = OFFICER_TRAITS[tKey];
                    return (
                      <span
                        key={tKey}
                        className="text-[9px] bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30"
                        title={trait?.effectText}
                      >
                        {trait?.name || tKey}
                      </span>
                    );
                  })
                ) : (
                  <span className="text-[9px] text-slate-500 italic">{t('no_traits', locale)}</span>
                )}
              </div>

              {/* Footer: Salary & Onboarding Penalty Indicator */}
              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-800/80">
                <span className="text-slate-400 font-mono">${off.salary}{t('salary_per_month', locale)}</span>

                {off.onboardingPenaltySprints > 0 && (
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 font-bold px-1.5 py-0.5 rounded border border-rose-500/40">
                    {t('onboarding_penalty', locale).replace('{n}', String(off.onboardingPenaltySprints))}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Bar */}
      <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
        <span className="text-slate-400 font-mono">
          {t('page_of', locale)
            .replace('{current}', String(currentPage))
            .replace('{total}', String(totalPages || 1))
            .replace('{count}', String(filteredOfficers.length))}
        </span>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded font-semibold text-slate-200"
          >
            {t('previous_page', locale)}
          </button>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded font-semibold text-slate-200"
          >
            {t('next_page', locale)}
          </button>
        </div>
      </div>

      {/* Officer Detail & Recruitment Modal */}
      {selectedOfficer && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rotk-box max-w-lg w-full p-6 rounded-2xl border-amber-500/50 space-y-5">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <OfficerPortrait officer={selectedOfficer} size="lg" />
                <div>
                  <h3 className="font-bold text-lg text-slate-100">{selectedOfficer.name}</h3>
                  <div className="text-amber-400 text-xs font-semibold">{selectedOfficer.rotkOriginalName} ({selectedOfficer.role})</div>
                </div>
              </div>

              <button
                onClick={() => setSelectedOfficer(null)}
                className="text-slate-400 hover:text-slate-100 font-bold"
              >
                ✕
              </button>
            </div>

            {!showChronicle && (
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded border border-slate-800">
                {selectedOfficer.bio}
              </p>
            )}

            {showChronicle && (
              <OfficerChronicle
                officer={selectedOfficer}
                bonds={bonds}
                officers={officers}
                locale={locale}
              />
            )}

            {/* Detailed Stats */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-slate-400">{t('stat_architecture', locale)}:</span>
                <span className="text-blue-400 font-bold ml-2">{selectedOfficer.stats.architecture}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-slate-400">{t('stat_prompt', locale)}:</span>
                <span className="text-emerald-400 font-bold ml-2">{selectedOfficer.stats.promptFineTuning}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-slate-400">{t('stat_infra', locale)}:</span>
                <span className="text-cyan-400 font-bold ml-2">{selectedOfficer.stats.infraCompute}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-slate-400">{t('stat_sop', locale)}:</span>
                <span className="text-purple-400 font-bold ml-2">{selectedOfficer.stats.sopDocs}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowChronicle(c => !c)}
                className={`py-2.5 px-4 rounded-lg font-semibold text-xs transition flex items-center justify-center gap-1.5 ${
                  showChronicle
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                <ScrollText className="w-4 h-4" />
                {showChronicle ? t('summary', locale) : t('chronicle', locale)}
              </button>

              <button
                onClick={() => {
                  setSelectedOfficer(null);
                  setShowChronicle(false);
                }}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-semibold text-xs transition"
              >
                {t('close', locale)}
              </button>

              {selectedOfficer.factionId !== playerFactionId && (
                <button
                  onClick={() => handleRecruit(selectedOfficer)}
                  className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-lg text-xs transition flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{t('recruit', locale).replace('${bonus}', (selectedOfficer.salary * 12 / 1000).toFixed(2))}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

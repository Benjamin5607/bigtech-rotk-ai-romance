import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { t } from '../../i18n/dictionary';
import { factionName } from '../../i18n/content';
import { ART, FACTION_EMBLEMS } from '../../data/art';
import { FactionId } from '../../types/game';
import {
  Map,
  Building2,
  Swords,
  Handshake,
  Hammer,
  Users,
  Shield,
  Coins,
  Cpu,
  AlertTriangle
} from 'lucide-react';
import { playSound } from '../../utils/soundEngine';

export const TianxiaMap: React.FC = () => {
  const {
    locale,
    provinces,
    factions,
    playerFactionId,
    officers,
    diplomacy,
    selectedProvinceId,
    setSelectedProvince,
    developCity,
    assignOfficerToCity,
    declareWar,
    formAlliance,
    raidCity,
    seizeCity
  } = useGameStore();

  const [assignOfficerId, setAssignOfficerId] = useState('');

  const selected = provinces.find(c => c.id === selectedProvinceId);
  const playerOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId);

  const otherFactions: FactionId[] = ['openai_ms', 'google_anthropic', 'meta_llama', 'niche_startups'].filter(
    f => f !== playerFactionId
  ) as FactionId[];

  const handleSelectCity = (cityId: string) => {
    playSound('click');
    setSelectedProvince(cityId === selectedProvinceId ? null : cityId);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl">
        <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
          <Map className="w-5 h-5" />
          {t('tianxia_title', locale)}
        </h1>
        <p className="text-slate-300 text-xs mt-1">{t('tianxia_subtitle', locale)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 rotk-box p-4 rounded-xl">
          <div
            className="relative w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950"
            style={{ aspectRatio: '16/9', minHeight: 420 }}
          >
            <img
              src={ART.worldMap}
              alt="World Map"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              onError={e => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 to-slate-950/60" />

            {provinces.map(city => {
              const owner = factions[city.ownerFactionId];
              const isPlayer = city.ownerFactionId === playerFactionId;
              const isSelected = city.id === selectedProvinceId;
              return (
                <button
                  key={city.id}
                  onClick={() => handleSelectCity(city.id)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10"
                  style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  title={locale === 'ko' ? city.name : city.nameEn}
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 transition-all ${
                      isSelected ? 'scale-150 ring-2 ring-amber-400' : 'group-hover:scale-125'
                    }`}
                    style={{
                      backgroundColor: owner?.color || '#64748b',
                      borderColor: isPlayer ? '#fbbf24' : '#475569',
                      boxShadow: `0 0 12px ${owner?.color}80`
                    }}
                  />
                  <span className="absolute left-5 top-0 whitespace-nowrap text-[10px] font-bold text-slate-100 bg-slate-900/80 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition">
                    {locale === 'ko' ? city.name : city.nameEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-3 text-[10px]">
            {Object.values(factions).map(f => (
              <div key={f.id} className="flex items-center gap-1.5">
                <img src={FACTION_EMBLEMS[f.id]} alt="" className="w-4 h-4 rounded-full" />
                <span style={{ color: f.color }}>{factionName(f, locale)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Side panel */}
        <div className="rotk-box p-5 rounded-xl space-y-4">
          {selected ? (
            <>
              <div className="border-b border-slate-700 pb-3">
                <h2 className="font-bold text-amber-300 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {locale === 'ko' ? selected.name : selected.nameEn}
                </h2>
                <p className="text-[10px] text-slate-400 mt-1">
                  {t('city_owner', locale)}: {factions[selected.ownerFactionId] ? factionName(factions[selected.ownerFactionId], locale) : ''}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-slate-950 p-2 rounded">
                  <span className="text-slate-500">{t('city_development', locale)}</span>
                  <div className="text-emerald-400 font-bold">{selected.development}%</div>
                </div>
                <div className="bg-slate-950 p-2 rounded">
                  <span className="text-slate-500">{t('city_defense', locale)}</span>
                  <div className="text-cyan-400 font-bold">{selected.defense}</div>
                </div>
                <div className="bg-slate-950 p-2 rounded">
                  <span className="text-slate-500">{t('city_income', locale)}</span>
                  <div className="text-amber-400 font-bold">${selected.monthlyIncome}k/mo</div>
                </div>
                <div className="bg-slate-950 p-2 rounded">
                  <span className="text-slate-500">{t('city_unrest', locale)}</span>
                  <div className={`font-bold ${selected.unrest > 50 ? 'text-rose-400' : 'text-slate-300'}`}>
                    {selected.unrest}%
                  </div>
                </div>
                <div className="bg-slate-950 p-2 rounded col-span-2">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> GPU
                  </span>
                  <div className="text-purple-300 font-bold">{selected.gpuCapacity.toLocaleString()}</div>
                </div>
              </div>

              {/* Garrison */}
              <div>
                <h3 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> {t('city_garrison', locale)}
                </h3>
                <div className="space-y-1">
                  {selected.garrisonOfficerIds.length === 0 ? (
                    <p className="text-[10px] text-slate-500">{t('city_no_garrison', locale)}</p>
                  ) : (
                    selected.garrisonOfficerIds.map(oid => {
                      const off = officers[oid];
                      return off ? (
                        <div key={oid} className="text-[10px] bg-slate-950 px-2 py-1 rounded flex justify-between">
                          <span>{off.name}</span>
                          <span className="text-cyan-400">⚔{off.warAbility}</span>
                        </div>
                      ) : null;
                    })
                  )}
                </div>
              </div>

              {/* Actions for player-owned cities */}
              {selected.ownerFactionId === playerFactionId && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      playSound('click');
                      developCity(selected.id);
                    }}
                    className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <Hammer className="w-3.5 h-3.5" />
                    {t('city_develop', locale)} ($8–16M)
                  </button>

                  <div className="flex gap-2">
                    <select
                      value={assignOfficerId}
                      onChange={e => setAssignOfficerId(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-700 rounded text-[10px] px-2 py-1.5"
                    >
                      <option value="">{t('city_assign_officer', locale)}</option>
                      {playerOfficers.map(o => (
                        <option key={o.id} value={o.id}>
                          {o.name} (⚔{o.warAbility})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => {
                        if (assignOfficerId) {
                          playSound('click');
                          assignOfficerToCity(assignOfficerId, selected.id);
                          setAssignOfficerId('');
                        }
                      }}
                      className="px-3 py-1.5 bg-blue-700 hover:bg-blue-600 rounded text-[10px] font-bold"
                    >
                      <Users className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Combat actions for enemy cities at war */}
              {selected.ownerFactionId !== playerFactionId && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      playSound('click');
                      raidCity(selected.id);
                    }}
                    className="w-full py-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    {t('city_raid', locale)}
                  </button>
                  <button
                    onClick={() => {
                      playSound('click');
                      seizeCity(selected.id);
                    }}
                    className="w-full py-2 bg-rose-700 hover:bg-rose-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {t('city_seize', locale)}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center text-slate-500 text-xs py-12">
              <Map className="w-8 h-8 mx-auto mb-2 opacity-40" />
              {t('tianxia_select_city', locale)}
            </div>
          )}

          {/* Diplomacy */}
          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1">
              <Handshake className="w-3.5 h-3.5" /> {t('diplomacy_title', locale)}
            </h3>
            <div className="space-y-2">
              {otherFactions.map(fid => {
                const rel = diplomacy.find(r => r.fromFaction === playerFactionId && r.toFaction === fid);
                const fac = factions[fid];
                return (
                  <div key={fid} className="bg-slate-950 p-2 rounded-lg flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img src={FACTION_EMBLEMS[fid]} alt="" className="w-5 h-5 rounded-full shrink-0" />
                      <span className="text-[10px] truncate" style={{ color: fac?.color }}>{fac ? factionName(fac, locale) : ''}</span>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => { playSound('click'); declareWar(fid); }}
                        className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          rel?.status === 'war' ? 'bg-rose-600' : 'bg-slate-800 hover:bg-rose-900'
                        }`}
                      >
                        {t('diplomacy_war', locale)}
                      </button>
                      <button
                        onClick={() => { playSound('click'); formAlliance(fid); }}
                        className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          rel?.status === 'ally' ? 'bg-emerald-600' : 'bg-slate-800 hover:bg-emerald-900'
                        }`}
                      >
                        {t('diplomacy_ally', locale)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Income summary */}
          <div className="bg-slate-950 p-3 rounded-lg text-[10px]">
            <div className="flex items-center gap-1 text-slate-400 mb-1">
              <Coins className="w-3 h-3" /> {t('tianxia_income_summary', locale)}
            </div>
            <div className="font-mono text-amber-400 font-bold">
              ${provinces
                .filter(c => c.ownerFactionId === playerFactionId)
                .reduce((s, c) => s + c.monthlyIncome, 0)
                .toLocaleString()}k/mo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

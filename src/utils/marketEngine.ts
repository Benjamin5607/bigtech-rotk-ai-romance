import type {
  Faction,
  FactionId,
  AgileTask,
  Scenario,
  City,
  Officer,
  GameLog,
  DifficultyMode
} from '../types/game';
import { scenarioTitle } from '../i18n/content';

export interface MarketEngineResult {
  factions: Record<FactionId, Faction>;
  officers: Record<string, Officer>;
  provinces: City[];
  gameStatus: 'playing' | 'victory' | 'game_over';
  newLogs: GameLog[];
}

export function updateMarketSharesAndSimulateRivals(params: {
  factions: Record<FactionId, Faction>;
  playerFactionId: FactionId;
  tasks: AgileTask[];
  scenario: Scenario;
  provinces: City[];
  officers: Record<string, Officer>;
  gameDay: number;
  currentDate: string;
  difficulty: DifficultyMode;
  locale: 'ko' | 'en';
}): MarketEngineResult {
  const {
    factions,
    playerFactionId,
    tasks,
    scenario,
    provinces,
    officers,
    gameDay,
    currentDate,
    difficulty,
    locale
  } = params;

  const updatedFactions = JSON.parse(JSON.stringify(factions)) as Record<FactionId, Faction>;
  const updatedOfficers = { ...officers };
  const updatedProvinces = provinces.map(c => ({ ...c }));
  const newLogs: GameLog[] = [];

  const isEn = locale === 'en';

  // 1. Simulate Rival Factions Economy & AI R&D
  Object.values(updatedFactions).forEach(fac => {
    if (fac.id === playerFactionId || fac.isBankrupt) return;

    // Rival city income
    const cityIncomeDailyM = updatedProvinces
      .filter(c => c.ownerFactionId === fac.id)
      .reduce((sum, c) => sum + (c.monthlyIncome / 30 / 1000) * (c.development / 100), 0);

    // Rival officer salary
    const rivalSalaryDailyK = Object.values(updatedOfficers)
      .filter(o => o.factionId === fac.id)
      .reduce((sum, o) => sum + o.salary / 30, 0);

    let difficultyBurnMult = 1.0;
    if (difficulty === 'easy') difficultyBurnMult = 1.15; // rivals burn slightly faster on easy
    else if (difficulty === 'hard') difficultyBurnMult = 0.8; // rivals burn slower on hard

    const netDailyBurnM = ((fac.dailyBurnRate + rivalSalaryDailyK) * difficultyBurnMult) / 1000 - cityIncomeDailyM;
    fac.capitalRunway = Math.max(0, fac.capitalRunway - netDailyBurnM);

    // Rival AI GPU investment every 8 days if Runway > $400M
    if (gameDay % 8 === 0 && fac.capitalRunway > 400 && !fac.isBankrupt) {
      const spendM = Math.min(200, Math.floor(fac.capitalRunway * 0.05));
      if (spendM > 30) {
        fac.capitalRunway -= spendM;
        fac.computeH100 += Math.floor((spendM * 1000) / 25); // $25k per H100
        fac.computeBlackwell += Math.floor((spendM * 1000) / 80); // $40k per Blackwell
        fac.slaRate = Math.min(99.9, Math.round((fac.slaRate + 0.05) * 10) / 10);
        fac.techDebt = Math.max(5, fac.techDebt - 1);
      }
    }

    // Check Rival Bankruptcy
    if (fac.capitalRunway <= 0 && !fac.isBankrupt) {
      fac.isBankrupt = true;
      fac.capitalRunway = 0;
      fac.marketShare = 0;

      newLogs.push({
        id: `log_bankrupt_${fac.id}_${Date.now()}`,
        timestamp: currentDate,
        message: isEn
          ? `💥 [BANKRUPT] ${fac.name} ran out of capital runway and went BANKRUPT! Eliminated from the market!`
          : `💥 [부도 발생] ${fac.name} 세력이 자금 런웨이 소진으로 파산(Bankrupt)하여 시장에서 퇴출되었습니다!`,
        type: 'danger'
      });

      // Release rival officers as free agents
      Object.keys(updatedOfficers).forEach(oid => {
        if (updatedOfficers[oid].factionId === fac.id) {
          updatedOfficers[oid] = { ...updatedOfficers[oid], factionId: null };
        }
      });

      // Neutralize cities owned by bankrupt rival
      updatedProvinces.forEach(c => {
        if (c.ownerFactionId === fac.id) {
          c.ownerFactionId = 'niche_startups';
          c.garrisonOfficerIds = [];
          c.unrest = 50;
        }
      });
    }
  });

  // 2. Calculate Market Power Scores & Dynamic Market Share
  const powerScores: Record<FactionId, number> = {
    openai_ms: 0,
    google_anthropic: 0,
    meta_llama: 0,
    niche_startups: 0
  };

  const doneTasksCount = tasks.filter(t => t.status === 'done').length;
  const waterfallProgressSum = scenario.phases.reduce((sum, p) => sum + p.progress, 0);

  Object.values(updatedFactions).forEach(fac => {
    if (fac.isBankrupt || fac.capitalRunway <= 0) {
      powerScores[fac.id] = 0;
      return;
    }

    const computePower = fac.computeH100 * 1.0 + fac.computeBlackwell * 2.5 + fac.powerCapacityGW * 6000;

    let deliveryPower = 0;
    if (fac.id === playerFactionId) {
      deliveryPower = doneTasksCount * 800 + waterfallProgressSum * 120;
    } else {
      // Rival AI simulated delivery power based on day + compute
      deliveryPower = gameDay * 120 + fac.computeH100 * 0.2;
    }

    const cityPower = updatedProvinces
      .filter(c => c.ownerFactionId === fac.id)
      .reduce((sum, c) => sum + c.development * 60 + c.monthlyIncome * 2, 0);

    const qualityPower = fac.slaRate * 120 - fac.techDebt * 60;

    powerScores[fac.id] = Math.max(10, computePower + deliveryPower + cityPower + qualityPower);
  });

  const totalPowerScore = Object.values(powerScores).reduce((a, b) => a + b, 0);

  if (totalPowerScore > 0) {
    let assignedShareTotal = 0;
    const activeFactionIds = Object.keys(updatedFactions).filter(
      id => !updatedFactions[id as FactionId].isBankrupt
    ) as FactionId[];

    activeFactionIds.forEach((id, idx) => {
      if (idx === activeFactionIds.length - 1) {
        // Give remainder to last active faction to make exact 100%
        updatedFactions[id].marketShare = Math.max(0, 100 - assignedShareTotal);
      } else {
        const share = Math.round((powerScores[id] / totalPowerScore) * 100);
        updatedFactions[id].marketShare = share;
        assignedShareTotal += share;
      }
    });
  }

  // 3. Victory & Game Over Evaluation
  let gameStatus: 'playing' | 'victory' | 'game_over' = 'playing';

  const playerFac = updatedFactions[playerFactionId];
  if (playerFac.capitalRunway <= 0) {
    gameStatus = 'game_over';
  } else {
    // Check if player has achieved Market Dominance (#1 Share AND all rivals bankrupt OR > 55% Market Share & All Gates Complete)
    const activeRivals = Object.values(updatedFactions).filter(
      f => f.id !== playerFactionId && !f.isBankrupt
    );

    const playerIsFirst = Object.values(updatedFactions).every(
      f => f.id === playerFactionId || f.marketShare <= playerFac.marketShare
    );

    const allGatesPassed = scenario.phases.every(p => p.status === 'completed');

    if ((allGatesPassed && playerIsFirst && playerFac.marketShare >= 35) || (activeRivals.length === 0 && playerIsFirst)) {
      gameStatus = 'victory';
      newLogs.push({
        id: `log_victory_${Date.now()}`,
        timestamp: currentDate,
        message: isEn
          ? `🏆 [GLOBAL MARKET DOMINANCE] You have bankrupted/surpassed all rival BigTechs and achieved #1 AI Market Share (${playerFac.marketShare}%)!`
          : `🏆 [BigTech 천하통일 승리!] 경쟁 세력을 제압하고 글로벌 AI 시장 점유율 1위(${playerFac.marketShare}%)로 시장을 완전 제패했습니다!`,
        type: 'success'
      });
    }
  }

  return {
    factions: updatedFactions,
    officers: updatedOfficers,
    provinces: updatedProvinces,
    gameStatus,
    newLogs
  };
}

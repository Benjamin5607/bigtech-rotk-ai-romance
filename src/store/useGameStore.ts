import { create } from 'zustand';
import {
  Scenario,
  Faction,
  FactionId,
  Officer,
  AgileTask,
  AgileTaskStatus,
  AgileTaskType,
  RiskEvent,
  GameLog,
  ScenarioId,
  WorkPackage,
  CrisisPlaybook,
  RaciCode,
  RaciAssignment,
  PmpProcessGroup,
  DmaicStage,
  City,
  DiplomacyRelation,
  DiplomacyStatus,
  OfficerBond,
  CampaignChapter
} from '../types/game';
import { SCENARIOS } from '../data/scenarios';
import { INITIAL_FACTIONS } from '../data/factions';
import { generate650Officers } from '../data/officers';
import { RISK_EVENTS } from '../data/events';
import { DEFAULT_WORK_PACKAGES, DEFAULT_CRISIS_PLAYBOOKS } from '../data/pmStandards';
import { cloneInitialCities } from '../data/provinces';
import { cloneInitialDiplomacy, getRelation } from '../data/diplomacy';
import { cloneInitialBonds } from '../data/bonds';
import { cloneAllChapters } from '../data/chapters';
import { Locale } from '../i18n/dictionary';
import { scenarioTitle, phaseName, eventAiName, eventOptLabel, taskTitle, factionName } from '../i18n/content';
import {
  getAvailablePoolTasks,
  templateToTask,
  OPEN_TASK_TARGET
} from '../data/taskBacklog';
import { DifficultyMode, AutoAssignOptions, AutoAssignStrategy } from '../types/game';
import { updateMarketSharesAndSimulateRivals } from '../utils/marketEngine';

function logMsg(locale: Locale, ko: string, en: string): string {
  return locale === 'en' ? en : ko;
}

/** Pull pool tasks until open backlog reaches target; returns newly spawned tasks. */
function spawnBacklogTasks(
  scenarioId: Scenario['id'],
  phaseId: string | undefined,
  sprintNumber: number,
  existingTasks: AgileTask[],
  countHint?: number
): AgileTask[] {
  const existingIds = new Set(existingTasks.map(t => t.id));
  const openCount = existingTasks.filter(t => t.status !== 'done').length;
  const need = Math.max(0, (countHint ?? OPEN_TASK_TARGET) - openCount);
  if (need <= 0 || !phaseId) return [];

  const available = getAvailablePoolTasks(scenarioId, phaseId, sprintNumber, existingIds);
  const picked = available.slice(0, need);
  return picked.map(t => templateToTask(t, sprintNumber));
}

export type ViewMode = 'csuite' | 'officers' | 'waterfall' | 'agile' | 'worldmap' | 'tianxia' | 'campaign' | 'raci' | 'crisis';

export interface CreateTaskPayload {
  title: string;
  description: string;
  type: AgileTaskType;
  complexity: 'Easy' | 'Medium' | 'Hard' | 'Critical';
  wbsCode?: string;
  processGroup?: PmpProcessGroup;
  dmaicStage?: DmaicStage;
  priority?: 'P0' | 'P1' | 'P2' | 'P3';
  acceptanceCriteria?: string[];
  storyPoints?: number;
  raci?: RaciAssignment[];
}

interface GameStoreState {
  locale: Locale;
  currentScenarioId: ScenarioId;
  scenario: Scenario;
  factions: Record<FactionId, Faction>;
  playerFactionId: FactionId;
  officers: Record<string, Officer>;
  tasks: AgileTask[];
  workPackages: WorkPackage[];
  crisisPlaybooks: CrisisPlaybook[];
  activeEvent: RiskEvent | null;
  currentDate: string;
  gameDay: number;
  sprintNumber: number;
  dayInSprint: number;
  isPaused: boolean;
  gameSpeed: number;
  logs: GameLog[];
  viewMode: ViewMode;
  gameStatus: 'playing' | 'victory' | 'game_over';
  difficultyMode: DifficultyMode;
  showGuideModal: boolean;
  showGlossaryModal: boolean;

  /** ROTK strategic layer */
  provinces: City[];
  diplomacy: DiplomacyRelation[];
  bonds: OfficerBond[];
  chapters: CampaignChapter[];
  selectedProvinceId: string | null;

  setLocale: (locale: Locale) => void;
  selectScenario: (scenarioId: ScenarioId) => void;
  togglePause: () => void;
  setGameSpeed: (speed: number) => void;
  setViewMode: (mode: ViewMode) => void;
  advanceDay: () => void;
  assignOfficerToTask: (taskId: string, officerId: string, raciCode?: RaciCode) => void;
  removeOfficerFromTask: (taskId: string, officerId: string) => void;
  setTaskRaci: (taskId: string, officerId: string, code: RaciCode | null) => void;
  moveTaskStatus: (taskId: string, status: AgileTaskStatus) => void;
  createNewTask: (payload: CreateTaskPayload) => void;
  recruitOfficer: (officerId: string) => boolean;
  resolveEventOption: (optionId: string) => void;
  passWaterfallGate: (phaseId: string) => { success: boolean; reason: string };
  buyGPU: (gpuType: 'H100' | 'Blackwell', quantity: number, costM: number) => boolean;
  addLog: (message: string, type?: GameLog['type']) => void;
  resetGame: () => void;

  setDifficultyMode: (mode: DifficultyMode) => void;
  setShowGuideModal: (show: boolean) => void;
  setShowGlossaryModal: (show: boolean) => void;
  autoAssignOfficersToTasks: (options?: AutoAssignOptions) => { count: number };
  autoConfigureRaciMatrix: () => { count: number };
  autoStationCityGarrisons: () => { count: number };
  advanceSprint: () => void;

  setWorkPackageRaci: (wpId: string, officerId: string, code: RaciCode | null) => void;
  addWorkPackage: (wp: Omit<WorkPackage, 'id' | 'raci'>) => void;
  removeWorkPackage: (wpId: string) => void;

  upsertCrisisPlaybook: (pb: CrisisPlaybook) => void;
  removeCrisisPlaybook: (pbId: string) => void;
  setPlaybookCommander: (pbId: string, officerId: string | null) => void;
  runPlaybookDrill: (pbId: string) => void;
  activatePlaybookForEvent: (pbId: string) => void;

  /** Strategic / ROTK actions */
  setSelectedProvince: (cityId: string | null) => void;
  developCity: (cityId: string) => boolean;
  assignOfficerToCity: (officerId: string, cityId: string) => void;
  setDiplomacy: (targetFactionId: FactionId, status: DiplomacyStatus) => void;
  declareWar: (targetFactionId: FactionId) => void;
  formAlliance: (targetFactionId: FactionId) => void;
  completeChapter: (chapterId: string) => boolean;
  raidCity: (cityId: string) => { success: boolean; message: string };
  seizeCity: (cityId: string) => { success: boolean; message: string };
}

const initialOfficers = generate650Officers();
const defaultScenario = SCENARIOS[0];

function upsertRaci(list: RaciAssignment[], officerId: string, code: RaciCode | null): RaciAssignment[] {
  const filtered = list.filter(r => r.officerId !== officerId);
  if (!code) return filtered;
  // PMP rule: only one Accountable
  const withoutDupA = code === 'A' ? filtered.filter(r => r.code !== 'A') : filtered;
  return [...withoutDupA, { officerId, code }];
}

function initStrategicState() {
  return {
    provinces: cloneInitialCities(),
    diplomacy: cloneInitialDiplomacy(),
    bonds: cloneInitialBonds(),
    chapters: cloneAllChapters(),
    selectedProvinceId: null as string | null
  };
}

function calcGarrisonPower(
  city: City,
  officers: Record<string, Officer>,
  factionGpu: number
): number {
  let power = city.defense + city.development * 0.5 + factionGpu / 1000;
  city.garrisonOfficerIds.forEach(oid => {
    const off = officers[oid];
    if (off) power += off.warAbility * 0.8 + off.loyalty * 0.2;
  });
  return power;
}

function isChapterUnlocked(chapters: CampaignChapter[], condition: string): boolean {
  if (condition === 'scenario_start') return true;
  if (condition.startsWith('complete_chapter:')) {
    const reqId = condition.replace('complete_chapter:', '');
    const req = chapters.find(c => c.id === reqId);
    return req?.completed ?? false;
  }
  return true;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  locale: 'ko',
  currentScenarioId: 'scenario_1_2024',
  scenario: defaultScenario,
  factions: JSON.parse(JSON.stringify(INITIAL_FACTIONS)),
  playerFactionId: defaultScenario.playerFactionId,
  officers: initialOfficers,
  tasks: JSON.parse(JSON.stringify(defaultScenario.initialTasks)),
  workPackages: JSON.parse(JSON.stringify(DEFAULT_WORK_PACKAGES)),
  crisisPlaybooks: JSON.parse(JSON.stringify(DEFAULT_CRISIS_PLAYBOOKS)),
  activeEvent: null,
  currentDate: '2024-03-01',
  gameDay: 1,
  sprintNumber: 1,
  dayInSprint: 1,
  isPaused: true,
  gameSpeed: 1,
  logs: [
    {
      id: 'log_0',
      timestamp: '2024-03-01',
      message: '《빅테크 삼국지: AI 연의》 시뮬레이션이 개시되었습니다. C-Suite 대시보드를 점검하십시오.',
      type: 'info'
    }
  ],
  viewMode: 'csuite',
  gameStatus: 'playing',
  difficultyMode: 'easy',
  showGuideModal: false,
  showGlossaryModal: false,
  ...initStrategicState(),

  setLocale: (locale) => set({ locale }),

  selectScenario: (scenarioId: ScenarioId) => {
    const locale = get().locale;
    const targetScenario = SCENARIOS.find(s => s.id === scenarioId) || SCENARIOS[0];
    const newFactions = JSON.parse(JSON.stringify(INITIAL_FACTIONS));
    const newOfficers = generate650Officers();

    const pFaction = newFactions[targetScenario.playerFactionId];
    if (pFaction) {
      pFaction.capitalRunway = targetScenario.initialRunway;
      pFaction.computeH100 = targetScenario.initialH100;
      pFaction.computeBlackwell = targetScenario.initialBlackwell;
    }

    set({
      currentScenarioId: scenarioId,
      scenario: JSON.parse(JSON.stringify(targetScenario)),
      factions: newFactions,
      playerFactionId: targetScenario.playerFactionId,
      officers: newOfficers,
      tasks: JSON.parse(JSON.stringify(targetScenario.initialTasks)),
      workPackages: JSON.parse(JSON.stringify(DEFAULT_WORK_PACKAGES)),
      crisisPlaybooks: JSON.parse(JSON.stringify(DEFAULT_CRISIS_PLAYBOOKS)),
      activeEvent: null,
      currentDate: scenarioId.includes('2025') ? '2025-01-15' : '2024-03-01',
      gameDay: 1,
      sprintNumber: 1,
      dayInSprint: 1,
      isPaused: true,
      logs: [
        {
          id: `log_init_${Date.now()}`,
          timestamp: logMsg(locale, '시나리오 개시', 'Scenario Start'),
          message: logMsg(
            locale,
            `${targetScenario.title} 가 시작되었습니다.`,
            `${scenarioTitle(targetScenario, 'en')} has started.`
          ),
          type: 'info'
        }
      ],
      gameStatus: 'playing',
      difficultyMode: get().difficultyMode || 'easy',
      showGuideModal: false,
      showGlossaryModal: false,
      ...initStrategicState()
    });
  },

  togglePause: () => set(state => ({ isPaused: !state.isPaused })),
  setGameSpeed: (speed) => set({ gameSpeed: speed }),
  setViewMode: (mode) => set({ viewMode: mode }),

  addLog: (message, type = 'info') => {
    const { currentDate, logs } = get();
    const newLog: GameLog = {
      id: `log_${Date.now()}_${Math.random()}`,
      timestamp: currentDate,
      message,
      type
    };
    set({ logs: [newLog, ...logs.slice(0, 99)] });
  },

  advanceDay: () => {
    const {
      gameDay,
      currentDate,
      sprintNumber,
      dayInSprint,
      factions,
      playerFactionId,
      officers,
      tasks,
      scenario,
      activeEvent,
      gameStatus,
      provinces,
      diplomacy
    } = get();

    if (gameStatus !== 'playing' || activeEvent !== null) return;

    const d = new Date(currentDate);
    d.setDate(d.getDate() + 1);
    const newDateStr = d.toISOString().split('T')[0];

    const updatedFactions = { ...factions };
    const playerFac = { ...updatedFactions[playerFactionId] };

    let dailySalaryTotalK = 0;
    Object.values(officers).forEach(off => {
      if (off.factionId === playerFactionId) {
        dailySalaryTotalK += off.salary / 30;
      }
    });

    // City income + war burn + unrest from strategic layer
    const updatedProvinces = provinces.map(city => {
      const next = { ...city };
      if (city.ownerFactionId === playerFactionId) {
        const dailyIncomeM = city.monthlyIncome / 30 / 1000;
        playerFac.capitalRunway += dailyIncomeM * (city.development / 100);
      }
      // Unrest rises if garrison loyalty is low
      if (city.garrisonOfficerIds.length > 0) {
        const avgLoyalty =
          city.garrisonOfficerIds.reduce((s, oid) => s + (officers[oid]?.loyalty ?? 50), 0) /
          city.garrisonOfficerIds.length;
        if (avgLoyalty < 60) {
          next.unrest = Math.min(100, next.unrest + 0.5);
        } else if (next.unrest > 0) {
          next.unrest = Math.max(0, next.unrest - 0.2);
        }
      }
      return next;
    });

    const atWarCount = diplomacy.filter(
      r => r.fromFaction === playerFactionId && r.status === 'war'
    ).length;
    const warBurnBonusK = atWarCount * 15;

    // Difficulty scaling: Easy gives burn discount + points boost, Hard increases burn
    const difficulty = get().difficultyMode || 'easy';
    let dailyBurnMultiplier = 1.0;
    let taskProgressMultiplier = 1.0;
    if (difficulty === 'easy') {
      dailyBurnMultiplier = 0.6;
      taskProgressMultiplier = 1.5;
    } else if (difficulty === 'hard') {
      dailyBurnMultiplier = 1.3;
      taskProgressMultiplier = 0.85;
    }

    // --- RACI Matrix Active Governance & Operational Synergy ---
    const workPackages = get().workPackages;
    const validWps = workPackages.filter(
      wp => wp.raci.filter(r => r.code === 'A').length === 1 && wp.raci.some(r => r.code === 'R')
    );
    const isRaciPerfect = workPackages.length > 0 && validWps.length === workPackages.length;
    const isRaciPoor = workPackages.length > 0 && validWps.length < Math.ceil(workPackages.length / 2);

    if (isRaciPerfect) {
      taskProgressMultiplier *= 1.2; // +20% task speed from clear R&R governance
      dailyBurnMultiplier *= 0.9;   // -10% burn discount from operational efficiency
      playerFac.slaRate = Math.min(99.9, Math.round((playerFac.slaRate + 0.03) * 100) / 100);
    } else if (isRaciPoor) {
      taskProgressMultiplier *= 0.85; // approval bottlenecks
      playerFac.techDebt = Math.min(100, Math.round((playerFac.techDebt + 0.15) * 10) / 10);
    }

    // Active Work Package Benefits
    validWps.forEach(wp => {
      if (wp.id === 'wp_1_1') playerFac.computeH100 += 20;
      else if (wp.id === 'wp_1_2') playerFac.slaRate = Math.min(99.9, playerFac.slaRate + 0.02);
      else if (wp.id === 'wp_2_1') {
        playerFac.slaRate = Math.min(99.9, playerFac.slaRate + 0.03);
        playerFac.techDebt = Math.max(0, playerFac.techDebt - 0.1);
      } else if (wp.id === 'wp_2_2') playerFac.techDebt = Math.max(0, playerFac.techDebt - 0.15);
      else if (wp.id === 'wp_3_1') playerFac.powerCapacityGW = Math.round((playerFac.powerCapacityGW + 0.005) * 1000) / 1000;
      else if (wp.id === 'wp_4_1') playerFac.capitalRunway += 0.15;
      else if (wp.id === 'wp_5_1') dailyBurnMultiplier *= 0.97;
    });

    // --- Crisis Playbook Active Shield & Stability ---
    const playbooks = get().crisisPlaybooks;
    const avgPlaybookReadiness =
      playbooks.reduce((s, p) => s + p.readinessScore, 0) / Math.max(1, playbooks.length);
    if (avgPlaybookReadiness >= 70) {
      playerFac.slaRate = Math.min(99.9, Math.round((playerFac.slaRate + 0.02) * 100) / 100);
      playerFac.techDebt = Math.max(0, Math.round((playerFac.techDebt - 0.1) * 10) / 10);
    }

    const totalDailyBurnK = (playerFac.dailyBurnRate + dailySalaryTotalK + warBurnBonusK) * dailyBurnMultiplier;
    playerFac.capitalRunway -= totalDailyBurnK / 1000;

    if (playerFac.capitalRunway <= 0) {
      playerFac.capitalRunway = 0;
      set({
        gameStatus: 'game_over',
        isPaused: true,
        factions: updatedFactions
      });
      get().addLog(
        logMsg(get().locale, '자본 런웨이가 완전 소진되어 부도 처리되었습니다! (Game Over)', 'Capital runway fully depleted — bankruptcy (Game Over)'),
        'danger'
      );
      return;
    }
    updatedFactions[playerFactionId] = playerFac;

    const updatedTasks: AgileTask[] = tasks.map(task => {
      if (task.status !== 'in_progress' || task.assignedOfficerIds.length === 0) {
        return task;
      }

      let dailyPointsGenerated = 0;
      task.assignedOfficerIds.forEach(offId => {
        const off = officers[offId];
        if (!off) return;

        let baseStat = 50;
        if (task.type === 'Infrastructure') baseStat = off.stats.infraCompute;
        else if (task.type === 'PostTraining') baseStat = off.stats.promptFineTuning;
        else if (task.type === 'SOPDocs') baseStat = off.stats.sopDocs;
        else if (task.type === 'LegacyIntegration') baseStat = off.stats.architecture;
        else if (task.type === 'SecurityAudit') baseStat = off.stats.sopDocs;
        else if (task.type === 'Quantization') baseStat = off.stats.architecture;

        let points = (baseStat / 10) * 0.8;

        // RACI: Accountable / Responsible get full credit; Consulted 70%; Informed 30%
        const raciEntry = task.raci?.find(r => r.officerId === offId);
        if (raciEntry?.code === 'C') points *= 0.7;
        if (raciEntry?.code === 'I') points *= 0.3;
        if (raciEntry?.code === 'A') points *= 1.1;

        if (off.onboardingPenaltySprints > 0) {
          if (!off.traits.includes('sop_master')) {
            points *= 0.5;
          }
        }

        if (off.traits.includes('workaholic')) points *= 1.25;
        if (off.traits.includes('prompt_whisperer') && task.type === 'PostTraining') points *= 1.2;
        if (off.traits.includes('infra_wizard') && task.type === 'Infrastructure') points *= 1.25;
        if (off.traits.includes('agent_architect') && task.type === 'LegacyIntegration') points *= 1.3;

        dailyPointsGenerated += points * taskProgressMultiplier;
      });

      // Readiness bonus from matching crisis playbook readiness
      const readinessAvg =
        get().crisisPlaybooks.reduce((s, p) => s + p.readinessScore, 0) /
        Math.max(1, get().crisisPlaybooks.length);
      if (readinessAvg >= 70 && task.type === 'SecurityAudit') {
        dailyPointsGenerated *= 1.1;
      }

      const newCompleted = Math.min(task.requiredPoints, task.completedPoints + dailyPointsGenerated);
      const isDone = newCompleted >= task.requiredPoints;
      const nextStatus: AgileTaskStatus = isDone ? 'done' : 'in_progress';

      if (isDone) {
        let rewardKo = '';
        let rewardEn = '';
        if (task.type === 'Infrastructure') {
          playerFac.computeH100 += 150;
          playerFac.computeBlackwell += 30;
          playerFac.capitalRunway += 15;
          rewardKo = 'H100 GPU +150, Blackwell +30, 런웨이 +$15M';
          rewardEn = 'H100 GPU +150, Blackwell +30, Runway +$15M';
        } else if (task.type === 'SecurityAudit') {
          playerFac.techDebt = Math.max(0, playerFac.techDebt - 5.0);
          playerFac.slaRate = Math.min(99.9, Math.round((playerFac.slaRate + 0.3) * 100) / 100);
          rewardKo = '기술부채 -5.0, SLA +0.3%';
          rewardEn = 'Tech Debt -5.0, SLA +0.3%';
        } else if (task.type === 'SOPDocs') {
          playerFac.techDebt = Math.max(0, playerFac.techDebt - 3.0);
          rewardKo = '기술부채 -3.0, 표준 SOP 확립';
          rewardEn = 'Tech Debt -3.0, Standard SOP Established';
        } else if (task.type === 'PostTraining') {
          playerFac.capitalRunway += 25;
          rewardKo = '런웨이 +$25M (모델 서비스 출시 수입), 시장 파워 상승';
          rewardKo = 'Runway +$25M (Model Release Revenue), Market Power Boost';
        } else if (task.type === 'LegacyIntegration') {
          playerFac.capitalRunway += 35;
          playerFac.techDebt = Math.max(0, playerFac.techDebt - 4.0);
          rewardKo = '런웨이 +$35M (엔터프라이즈 B2B 계약), 기술부채 -4.0';
          rewardEn = 'Runway +$35M (Enterprise B2B Contract), Tech Debt -4.0';
        } else if (task.type === 'Quantization') {
          playerFac.capitalRunway += 20;
          playerFac.slaRate = Math.min(99.9, Math.round((playerFac.slaRate + 0.2) * 100) / 100);
          rewardKo = '런웨이 +$20M, SLA +0.2%';
          rewardEn = 'Runway +$20M, SLA +0.2%';
        }

        get().addLog(
          logMsg(
            get().locale,
            `🎉 [Sprint Task 완료 보상] '${task.title}' 완수! (${rewardKo})`,
            `🎉 [Task Reward] '${taskTitle(task, scenario.id, 'en')}' Completed! (${rewardEn})`
          ),
          'success'
        );
      }

      return {
        ...task,
        completedPoints: Math.round(newCompleted * 10) / 10,
        status: nextStatus
      };
    });

    const updatedScenario = { ...scenario };
    const activePhase = updatedScenario.phases.find(p => p.status === 'in_progress');
    if (activePhase) {
      if (activePhase.remainingDays > 0) {
        activePhase.remainingDays -= 1;
      }

      const doneTaskCount = updatedTasks.filter(t => t.status === 'done').length;
      const totalTaskCount = Math.max(1, updatedTasks.length);
      const taskProgress = (doneTaskCount / totalTaskCount) * 100;
      const timeProgress = ((activePhase.durationDays - activePhase.remainingDays) / activePhase.durationDays) * 100;

      activePhase.progress = Math.min(100, Math.round((taskProgress * 0.7 + timeProgress * 0.3)));

      if (activePhase.remainingDays <= 0 || activePhase.progress >= 95) {
        activePhase.status = 'gate_review';
        get().addLog(
          logMsg(
            get().locale,
            `[Macro Waterfall] '${activePhase.name}' 게이트 검수 단계에 진입하였습니다! 게이트 통과 검토를 진행하세요.`,
            `[Macro Waterfall] '${phaseName(activePhase, scenario.id, 'en')}' entered gate review! Proceed with gate approval.`
          ),
          'warning'
        );
      }
    }

    let nextSprintNumber = sprintNumber;
    let nextDayInSprint = dayInSprint + 1;
    let tasksAfterSpawn = updatedTasks;
    const locale = get().locale;

    if (nextDayInSprint > 10) {
      nextDayInSprint = 1;
      nextSprintNumber += 1;

      const doneInSprint = tasksAfterSpawn.filter(t => t.status === 'done');
      const sprintVelocity = doneInSprint.reduce((s, t) => s + (t.storyPoints || 0), 0);

      const updatedOfficers = { ...officers };
      Object.keys(updatedOfficers).forEach(id => {
        if (updatedOfficers[id].factionId === playerFactionId) {
          if (sprintVelocity >= 10) {
            updatedOfficers[id].loyalty = Math.min(100, updatedOfficers[id].loyalty + 5);
            updatedOfficers[id].energy = Math.min(100, updatedOfficers[id].energy + 10);
          }
          if (updatedOfficers[id].onboardingPenaltySprints > 0) {
            updatedOfficers[id].onboardingPenaltySprints -= 1;
          }
        }
      });
      if (sprintVelocity >= 10) {
        playerFac.capitalRunway += 40; // $40M Innovation Grant
      }
      set({ officers: updatedOfficers });

      get().addLog(
        logMsg(
          locale,
          `🚀 [Sprint Retrospective] 제 ${sprintNumber} 스프린트 완료! (속도: ${sprintVelocity} pt) ${
            sprintVelocity >= 10 ? '→ 혁신 보상금 +$40M 및 장수 사기/충성도 상승!' : ''
          }`,
          `🚀 [Sprint Retrospective] Sprint ${sprintNumber} completed! (Velocity: ${sprintVelocity} pt) ${
            sprintVelocity >= 10 ? '→ +$40M Innovation Bonus & Morale Boost!' : ''
          }`
        ),
        'success'
      );
    }

    // Continuously feed backlog based on active phase + sprint progress
    const feedPhaseId =
      updatedScenario.phases.find(p => p.status === 'in_progress' || p.status === 'gate_review')?.id;
    const spawned = spawnBacklogTasks(
      scenario.id,
      feedPhaseId,
      nextSprintNumber,
      tasksAfterSpawn
    );
    if (spawned.length > 0) {
      tasksAfterSpawn = [...spawned, ...tasksAfterSpawn];
      const names = spawned
        .map(t => (locale === 'en' ? taskTitle(t, scenario.id, 'en') : t.title))
        .join(', ');
      get().addLog(
        logMsg(
          locale,
          `📋 신규 백로그 ${spawned.length}건 유입: ${names}`,
          `📋 ${spawned.length} new backlog item(s): ${names}`
        ),
        'info'
      );
    }

    let triggeredEvent: RiskEvent | null = null;
    const eventChance = difficulty === 'easy' ? 0.02 : difficulty === 'hard' ? 0.08 : 0.05;
    if (Math.random() < eventChance) {
      const randomEvt = RISK_EVENTS[Math.floor(Math.random() * RISK_EVENTS.length)];
      
      const playbooks = get().crisisPlaybooks;
      const matchedPb = playbooks.find(p => p.triggerEventId === randomEvt.id);
      if (matchedPb && matchedPb.readinessScore >= 75) {
        // Auto-intercepted by Crisis Shield!
        get().addLog(
          logMsg(
            locale,
            `🛡️ [위기대응 매뉴얼 자동 방어] 매뉴얼 '${matchedPb.name}' (준비도 ${matchedPb.readinessScore}%)가 발동되어 위기 '${randomEvt.aiEventName}' 피해를 80% 무력화하고 자동 제압했습니다!`,
            `🛡️ [Crisis Playbook Auto-Defense] Playbook '${matchedPb.nameEn}' (Readiness ${matchedPb.readinessScore}%) intercepted crisis '${eventAiName(randomEvt, 'en')}' with 80% damage reduction!`
          ),
          'success'
        );
        playerFac.capitalRunway = Math.max(0, playerFac.capitalRunway - 5); // Minimal mitigation cost
      } else {
        triggeredEvent = randomEvt;
        get().addLog(
          logMsg(locale, `🚨 돌발 위기 경보: ${randomEvt.aiEventName}`, `🚨 Crisis alert: ${eventAiName(randomEvt, 'en')}`),
          'danger'
        );
      }
    }

    // Dynamic Market Share & Rival Economy Simulation Loop
    const marketRes = updateMarketSharesAndSimulateRivals({
      factions: updatedFactions,
      playerFactionId,
      tasks: tasksAfterSpawn,
      scenario: updatedScenario,
      provinces: updatedProvinces,
      officers,
      gameDay: gameDay + 1,
      currentDate: newDateStr,
      difficulty,
      locale
    });

    marketRes.newLogs.forEach(l => get().addLog(l.message, l.type));

    const finalGameStatus = marketRes.gameStatus !== 'playing' ? marketRes.gameStatus : gameStatus;

    set({
      gameDay: gameDay + 1,
      currentDate: newDateStr,
      sprintNumber: nextSprintNumber,
      dayInSprint: nextDayInSprint,
      factions: marketRes.factions,
      tasks: tasksAfterSpawn,
      scenario: updatedScenario,
      provinces: marketRes.provinces,
      officers: marketRes.officers,
      activeEvent: triggeredEvent,
      gameStatus: finalGameStatus,
      isPaused: triggeredEvent !== null || finalGameStatus !== 'playing' ? true : get().isPaused
    });
  },

  assignOfficerToTask: (taskId, officerId, raciCode = 'R') => {
    const { tasks, officers } = get();
    const task = tasks.find(t => t.id === taskId);
    const officer = officers[officerId];
    if (!task || !officer) return;

    const updatedOfficers = { ...officers };
    updatedOfficers[officerId] = { ...officer, currentTaskId: taskId };

    const updatedTasks = tasks.map(t => {
      if (t.id !== taskId) return t;
      const assigned = t.assignedOfficerIds.includes(officerId)
        ? t.assignedOfficerIds
        : [...t.assignedOfficerIds, officerId];
      const raci = upsertRaci(t.raci || [], officerId, raciCode);
      return {
        ...t,
        assignedOfficerIds: assigned,
        raci,
        status: t.status === 'todo' ? 'in_progress' as AgileTaskStatus : t.status
      };
    });

    set({ tasks: updatedTasks, officers: updatedOfficers });
    const { locale, scenario } = get();
    get().addLog(
      logMsg(
        locale,
        `${officer.name} → '${task.title}' [${raciCode}] 배치`,
        `${officer.name} → '${taskTitle(task, scenario.id, 'en')}' [${raciCode}] assigned`
      ),
      'info'
    );
  },

  removeOfficerFromTask: (taskId, officerId) => {
    const { tasks, officers } = get();
    const updatedOfficers = { ...officers };
    if (updatedOfficers[officerId]) {
      updatedOfficers[officerId].currentTaskId = null;
    }

    const updatedTasks = tasks.map(t => {
      if (t.id !== taskId) return t;
      const nextAssigned = t.assignedOfficerIds.filter(id => id !== officerId);
      return {
        ...t,
        assignedOfficerIds: nextAssigned,
        raci: (t.raci || []).filter(r => r.officerId !== officerId),
        status: nextAssigned.length === 0 && t.status === 'in_progress' ? 'todo' as AgileTaskStatus : t.status
      };
    });

    set({ tasks: updatedTasks, officers: updatedOfficers });
  },

  setTaskRaci: (taskId, officerId, code) => {
    const { tasks } = get();
    set({
      tasks: tasks.map(t =>
        t.id === taskId ? { ...t, raci: upsertRaci(t.raci || [], officerId, code) } : t
      )
    });
  },

  moveTaskStatus: (taskId, status) => {
    const { tasks } = get();
    set({ tasks: tasks.map(t => (t.id === taskId ? { ...t, status } : t)) });
  },

  createNewTask: (payload) => {
    const { tasks, sprintNumber } = get();
    let requiredPoints = 60;
    if (payload.complexity === 'Medium') requiredPoints = 90;
    if (payload.complexity === 'Hard') requiredPoints = 130;
    if (payload.complexity === 'Critical') requiredPoints = 180;

    const newTask: AgileTask = {
      id: `task_custom_${Date.now()}`,
      title: payload.title,
      description: payload.description,
      type: payload.type,
      complexity: payload.complexity,
      requiredPoints,
      completedPoints: 0,
      assignedOfficerIds: payload.raci?.map(r => r.officerId) || [],
      status: 'todo',
      sprintCreated: sprintNumber,
      riskTriggerChance: 10,
      wbsCode: payload.wbsCode || `9.${tasks.length + 1}`,
      processGroup: payload.processGroup || 'Executing',
      dmaicStage: payload.dmaicStage || 'Improve',
      priority: payload.priority || 'P2',
      acceptanceCriteria: payload.acceptanceCriteria || [],
      storyPoints: payload.storyPoints || Math.ceil(requiredPoints / 20),
      raci: payload.raci || []
    };

    set({ tasks: [newTask, ...tasks] });
    get().addLog(
      logMsg(
        get().locale,
        `PMP 백로그 '${payload.title}' (WBS ${newTask.wbsCode}) 추가`,
        `PMP backlog '${payload.title}' (WBS ${newTask.wbsCode}) added`
      ),
      'info'
    );
  },

  recruitOfficer: (officerId) => {
    const { officers, playerFactionId, factions } = get();
    const off = officers[officerId];
    if (!off || off.factionId === playerFactionId) return false;

    const recruitBonusCost = (off.salary * 12) / 1000;
    const fac = factions[playerFactionId];

    if (fac.capitalRunway < recruitBonusCost) {
      get().addLog(
        logMsg(get().locale, `채용 서이닝 보너스 부족 ($${recruitBonusCost.toFixed(2)}M)`, `Insufficient signing bonus ($${recruitBonusCost.toFixed(2)}M)`),
        'warning'
      );
      return false;
    }

    const successChance = Math.max(0.2, (100 - off.loyalty) / 100 + 0.3);
    if (Math.random() <= successChance) {
      const updatedOfficers = { ...officers };
      updatedOfficers[officerId] = {
        ...off,
        factionId: playerFactionId,
        loyalty: 80,
        onboardingPenaltySprints: 2
      };
      const updatedFactions = { ...factions };
      updatedFactions[playerFactionId].capitalRunway -= recruitBonusCost;
      set({ officers: updatedOfficers, factions: updatedFactions });
      get().addLog(
        logMsg(get().locale, `🎉 영입 성공: ${off.name} (온보딩 페널티 2스프린트)`, `🎉 Recruited: ${off.name} (2-sprint onboarding penalty)`),
        'success'
      );
      return true;
    }
    get().addLog(
      logMsg(get().locale, `영입 실패: ${off.name}`, `Recruitment failed: ${off.name}`),
      'warning'
    );
    return false;
  },

  resolveEventOption: (optionId) => {
    const { activeEvent, playerFactionId, factions, scenario, addLog } = get();
    if (!activeEvent) return;

    const opt = activeEvent.options.find(o => o.id === optionId);
    if (!opt) return;

    const updatedFactions = { ...factions };
    const pFac = updatedFactions[playerFactionId];

    if (opt.costRunway) pFac.capitalRunway += opt.costRunway;
    if (opt.techDebtDelta) pFac.techDebt = Math.max(0, Math.min(100, pFac.techDebt + opt.techDebtDelta));

    const updatedScenario = { ...scenario };
    const activePhase = updatedScenario.phases.find(p => p.status === 'in_progress' || p.status === 'gate_review');
    if (activePhase && opt.delayDays) {
      activePhase.remainingDays += opt.delayDays;
    }

    // Playbook readiness reduces delay / tech debt impact
    const linked = get().crisisPlaybooks.find(p => p.triggerEventId === activeEvent.id);
    if (linked && linked.readinessScore >= 70) {
      if (activePhase && opt.delayDays) {
        activePhase.remainingDays = Math.max(0, activePhase.remainingDays - Math.floor(opt.delayDays / 2));
      }
      if (opt.techDebtDelta && opt.techDebtDelta > 0) {
        pFac.techDebt = Math.max(0, pFac.techDebt - Math.floor(opt.techDebtDelta / 2));
      }
      addLog(
        logMsg(
          get().locale,
          `플레이북 '${linked.name}' 준비도 ${linked.readinessScore}% — 영향 완화 적용`,
          `Playbook '${linked.nameEn}' readiness ${linked.readinessScore}% — impact mitigated`
        ),
        'success'
      );
    }

    set({
      activeEvent: null,
      isPaused: false,
      factions: updatedFactions,
      scenario: updatedScenario
    });

    addLog(
      logMsg(get().locale, `위기 대응: [${opt.label}]`, `Crisis response: [${eventOptLabel(activeEvent, opt, 'en')}]`),
      'info'
    );
  },

  passWaterfallGate: (phaseId) => {
    const { scenario, playerFactionId, factions, addLog, tasks, sprintNumber, locale } = get();
    const updatedScenario = { ...scenario };
    const phaseIndex = updatedScenario.phases.findIndex(p => p.id === phaseId);
    if (phaseIndex === -1) {
      return { success: false, reason: logMsg(locale, '존재하지 않는 Phase', 'Unknown phase') };
    }

    const phase = updatedScenario.phases[phaseIndex];
    const pFac = factions[playerFactionId];

    if (pFac.computeH100 < phase.gateRequirements.minH100) {
      return {
        success: false,
        reason: logMsg(
          locale,
          `H100 부족 (${pFac.computeH100}/${phase.gateRequirements.minH100})`,
          `Insufficient H100 (${pFac.computeH100}/${phase.gateRequirements.minH100})`
        )
      };
    }
    if (pFac.computeBlackwell < phase.gateRequirements.minBlackwell) {
      return {
        success: false,
        reason: logMsg(
          locale,
          `Blackwell 부족 (${pFac.computeBlackwell}/${phase.gateRequirements.minBlackwell})`,
          `Insufficient Blackwell (${pFac.computeBlackwell}/${phase.gateRequirements.minBlackwell})`
        )
      };
    }

    phase.status = 'completed';
    phase.progress = 100;

    let nextTasks = tasks;

    if (phaseIndex + 1 < updatedScenario.phases.length) {
      const nextPhase = updatedScenario.phases[phaseIndex + 1];
      nextPhase.status = 'in_progress';
      addLog(
        logMsg(
          locale,
          `✨ Gate 통과 → '${nextPhase.name}'`,
          `✨ Gate passed → '${phaseName(nextPhase, scenario.id, 'en')}'`
        ),
        'success'
      );

      // Unlock the next phase's project backlog immediately
      const spawned = spawnBacklogTasks(scenario.id, nextPhase.id, sprintNumber, nextTasks, OPEN_TASK_TARGET + 1);
      if (spawned.length > 0) {
        nextTasks = [...spawned, ...nextTasks];
        const names = spawned
          .map(t => (locale === 'en' ? taskTitle(t, scenario.id, 'en') : t.title))
          .join(', ');
        addLog(
          logMsg(
            locale,
            `📋 Phase 백로그 개방: ${names}`,
            `📋 Phase backlog unlocked: ${names}`
          ),
          'info'
        );
      }
    } else {
      set({ gameStatus: 'victory', isPaused: true });
      addLog(
        logMsg(locale, '🏆 모든 Phase Gate 통과 — 승리!', '🏆 All phase gates passed — Victory!'),
        'success'
      );
    }

    set({ scenario: updatedScenario, tasks: nextTasks });
    return { success: true, reason: logMsg(locale, 'Gate 통과', 'Gate passed') };
  },

  buyGPU: (gpuType, quantity, costM) => {
    const { playerFactionId, factions, addLog } = get();
    const updatedFactions = { ...factions };
    const pFac = updatedFactions[playerFactionId];
    if (pFac.capitalRunway < costM) {
      addLog(
        logMsg(get().locale, `GPU 구매 자본 부족 ($${costM}M)`, `Insufficient capital for GPU purchase ($${costM}M)`),
        'warning'
      );
      return false;
    }
    pFac.capitalRunway -= costM;
    if (gpuType === 'H100') pFac.computeH100 += quantity;
    if (gpuType === 'Blackwell') pFac.computeBlackwell += quantity;
    set({ factions: updatedFactions });
    addLog(
      logMsg(
        get().locale,
        `${gpuType} ${quantity.toLocaleString()}장 수급 ($${costM}M)`,
        `Acquired ${quantity.toLocaleString()} ${gpuType} ($${costM}M)`
      ),
      'success'
    );
    return true;
  },

  setWorkPackageRaci: (wpId, officerId, code) => {
    const { workPackages } = get();
    set({
      workPackages: workPackages.map(wp =>
        wp.id === wpId ? { ...wp, raci: upsertRaci(wp.raci, officerId, code) } : wp
      )
    });
  },

  addWorkPackage: (wp) => {
    const { workPackages } = get();
    const newWp: WorkPackage = {
      ...wp,
      id: `wp_custom_${Date.now()}`,
      raci: []
    };
    set({ workPackages: [...workPackages, newWp] });
    get().addLog(
      logMsg(
        get().locale,
        `워크패키지 ${newWp.wbsCode} '${newWp.name}' 추가`,
        `Work package ${newWp.wbsCode} '${newWp.name}' added`
      ),
      'info'
    );
  },

  removeWorkPackage: (wpId) => {
    set({ workPackages: get().workPackages.filter(w => w.id !== wpId) });
  },

  upsertCrisisPlaybook: (pb) => {
    const { crisisPlaybooks } = get();
    const exists = crisisPlaybooks.some(p => p.id === pb.id);
    set({
      crisisPlaybooks: exists
        ? crisisPlaybooks.map(p => (p.id === pb.id ? pb : p))
        : [...crisisPlaybooks, pb]
    });
    get().addLog(
      logMsg(
        get().locale,
        `위기대응 플레이북 '${pb.name}' ${exists ? '갱신' : '등록'}`,
        `Crisis playbook '${pb.nameEn}' ${exists ? 'updated' : 'registered'}`
      ),
      'info'
    );
  },

  removeCrisisPlaybook: (pbId) => {
    set({ crisisPlaybooks: get().crisisPlaybooks.filter(p => p.id !== pbId) });
  },

  setPlaybookCommander: (pbId, officerId) => {
    set({
      crisisPlaybooks: get().crisisPlaybooks.map(p =>
        p.id === pbId ? { ...p, assignedCommanderId: officerId } : p
      )
    });
  },

  runPlaybookDrill: (pbId) => {
    const { crisisPlaybooks, currentDate, factions, playerFactionId } = get();
    const pb = crisisPlaybooks.find(p => p.id === pbId);
    if (!pb) return;

    const costM = 5;
    const updatedFactions = { ...factions };
    if (updatedFactions[playerFactionId].capitalRunway < costM) {
      get().addLog(
        logMsg(get().locale, '모의훈련 비용 $5M 부족', 'Insufficient funds for drill ($5M)'),
        'warning'
      );
      return;
    }
    updatedFactions[playerFactionId].capitalRunway -= costM;

    const gain = 15 + Math.floor(Math.random() * 10);
    set({
      factions: updatedFactions,
      crisisPlaybooks: crisisPlaybooks.map(p =>
        p.id === pbId
          ? {
              ...p,
              lastDrillDate: currentDate,
              readinessScore: Math.min(100, p.readinessScore + gain)
            }
          : p
      )
    });
    get().addLog(
      logMsg(
        get().locale,
        `모의훈련 완료: '${pb.name}' 준비도 +${gain}% (비용 $5M)`,
        `Drill complete: '${pb.nameEn}' readiness +${gain}% (cost $5M)`
      ),
      'success'
    );
  },

  activatePlaybookForEvent: (pbId) => {
    const { crisisPlaybooks, activeEvent, resolveEventOption, locale } = get();
    const pb = crisisPlaybooks.find(p => p.id === pbId);
    if (!pb || !activeEvent) return;

    // Prefer first option with mitigation bias when readiness high
    const opt = activeEvent.options[0];
    if (opt) {
      get().addLog(
        logMsg(
          locale,
          `플레이북 '${pb.name}' 활성화 → ${opt.label}`,
          `Playbook '${pb.nameEn}' activated → ${eventOptLabel(activeEvent, opt, 'en')}`
        ),
        'warning'
      );
      resolveEventOption(opt.id);
    }
  },

  setSelectedProvince: (cityId) => set({ selectedProvinceId: cityId }),

  developCity: (cityId) => {
    const { provinces, factions, playerFactionId, addLog, locale } = get();
    const cityIdx = provinces.findIndex(c => c.id === cityId);
    if (cityIdx === -1) return false;
    const city = provinces[cityIdx];
    const cityLabel = locale === 'en' ? city.nameEn : city.name;
    if (city.ownerFactionId !== playerFactionId) {
      addLog(logMsg(locale, '자국 영토만 개발할 수 있습니다.', 'You can only develop your own territory.'), 'warning');
      return false;
    }
    if (city.development >= 100) {
      addLog(logMsg(locale, '이미 최대 개발도입니다.', 'Already at max development.'), 'info');
      return false;
    }
    const costM = 8 + Math.floor(city.development / 10);
    const fac = { ...factions[playerFactionId] };
    if (fac.capitalRunway < costM) {
      addLog(logMsg(locale, `개발 자금 부족 ($${costM}M)`, `Insufficient development funds ($${costM}M)`), 'warning');
      return false;
    }
    fac.capitalRunway -= costM;
    const updated = [...provinces];
    updated[cityIdx] = {
      ...city,
      development: Math.min(100, city.development + 5),
      monthlyIncome: city.monthlyIncome + 8,
      unrest: Math.max(0, city.unrest - 3)
    };
    set({
      provinces: updated,
      factions: { ...factions, [playerFactionId]: fac }
    });
    addLog(logMsg(locale, `[${cityLabel}] 내정 개발 (+5) — $${costM}M`, `[${cityLabel}] Internal development (+5) — $${costM}M`), 'success');
    return true;
  },

  assignOfficerToCity: (officerId, cityId) => {
    const { officers, provinces, playerFactionId, addLog, locale } = get();
    const officer = officers[officerId];
    const cityIdx = provinces.findIndex(c => c.id === cityId);
    if (!officer || cityIdx === -1) return;
    if (officer.factionId !== playerFactionId) {
      addLog(logMsg(locale, '자국 장수만 배치할 수 있습니다.', 'You can only station your own officers.'), 'warning');
      return;
    }
    const city = provinces[cityIdx];
    const cityLabel = locale === 'en' ? city.nameEn : city.name;
    if (city.ownerFactionId !== playerFactionId) {
      addLog(logMsg(locale, '자국 도시에만 배치할 수 있습니다.', 'You can only station officers in your cities.'), 'warning');
      return;
    }

    const updatedOfficers = { ...officers };
    let updatedProvinces = provinces.map(c => ({ ...c }));

    if (officer.cityId) {
      const prevIdx = updatedProvinces.findIndex(c => c.id === officer.cityId);
      if (prevIdx >= 0) {
        updatedProvinces[prevIdx] = {
          ...updatedProvinces[prevIdx],
          garrisonOfficerIds: updatedProvinces[prevIdx].garrisonOfficerIds.filter(id => id !== officerId)
        };
      }
    }
    updatedOfficers[officerId] = { ...officer, cityId };

    const garrison = city.garrisonOfficerIds.includes(officerId)
      ? city.garrisonOfficerIds
      : [...city.garrisonOfficerIds, officerId];
    updatedProvinces[cityIdx] = { ...city, garrisonOfficerIds: garrison };

    set({ officers: updatedOfficers, provinces: updatedProvinces });
    addLog(
      logMsg(locale, `${officer.name} → [${cityLabel}] 수비대 배치`, `${officer.name} → stationed at [${cityLabel}]`),
      'info'
    );
  },

  setDiplomacy: (targetFactionId, status) => {
    const { diplomacy, playerFactionId, addLog, factions, locale } = get();
    const updated = diplomacy.map(r => {
      if (r.fromFaction === playerFactionId && r.toFaction === targetFactionId) {
        return { ...r, status, favor: status === 'ally' ? 60 : status === 'war' ? -70 : status === 'trade' ? 30 : 0 };
      }
      if (r.fromFaction === targetFactionId && r.toFaction === playerFactionId) {
        return { ...r, status, favor: status === 'ally' ? 60 : status === 'war' ? -70 : status === 'trade' ? 30 : 0 };
      }
      return r;
    });
    set({ diplomacy: updated });
    const targetName = factionName(factions[targetFactionId], locale);
    addLog(
      logMsg(locale, `외교 상태 변경: ${targetName} → ${status}`, `Diplomacy changed: ${targetName} → ${status}`),
      'info'
    );
  },

  declareWar: (targetFactionId) => {
    const { factions, locale } = get();
    get().setDiplomacy(targetFactionId, 'war');
    const targetName = factionName(factions[targetFactionId], locale);
    get().addLog(
      logMsg(locale, `⚔️ ${targetName}에 전쟁 선포!`, `⚔️ Declared war on ${targetName}!`),
      'danger'
    );
  },

  formAlliance: (targetFactionId) => {
    const { factions, locale } = get();
    get().setDiplomacy(targetFactionId, 'ally');
    const targetName = factionName(factions[targetFactionId], locale);
    get().addLog(
      logMsg(locale, `🤝 ${targetName}과 동맹 체결!`, `🤝 Alliance formed with ${targetName}!`),
      'success'
    );
  },

  completeChapter: (chapterId) => {
    const {
      chapters,
      currentScenarioId,
      factions,
      playerFactionId,
      provinces,
      officers,
      addLog,
      locale
    } = get();
    const ch = chapters.find(c => c.id === chapterId);
    if (!ch || ch.scenarioId !== currentScenarioId) return false;
    if (ch.completed) return false;
    if (!isChapterUnlocked(chapters, ch.unlockCondition)) {
      addLog(logMsg(locale, '아직 잠긴 장입니다. 이전 장을 완료하세요.', 'Chapter locked. Complete the previous chapter first.'), 'warning');
      return false;
    }

    const updatedChapters = chapters.map(c =>
      c.id === chapterId ? { ...c, completed: true } : c
    );
    const updatedFactions = { ...factions };
    const pFac = { ...updatedFactions[playerFactionId] };
    const rewards = ch.rewards;

    if (rewards.runway) pFac.capitalRunway += rewards.runway;
    if (rewards.h100) pFac.computeH100 += rewards.h100;
    if (rewards.blackwell) pFac.computeBlackwell += rewards.blackwell;
    updatedFactions[playerFactionId] = pFac;

    let updatedProvinces = [...provinces];
    if (rewards.development) {
      const capital = updatedProvinces.find(
        c => c.ownerFactionId === playerFactionId && c.garrisonOfficerIds.includes('off_001')
      ) || updatedProvinces.find(c => c.ownerFactionId === playerFactionId);
      if (capital) {
        updatedProvinces = updatedProvinces.map(c =>
          c.id === capital.id
            ? { ...c, development: Math.min(100, c.development + rewards.development!) }
            : c
        );
      }
    }

    const updatedOfficers = { ...officers };
    if (rewards.fame) {
      Object.keys(updatedOfficers).forEach(id => {
        if (updatedOfficers[id].factionId === playerFactionId) {
          updatedOfficers[id] = {
            ...updatedOfficers[id],
            fame: Math.min(100, updatedOfficers[id].fame + Math.floor(rewards.fame! / 10))
          };
        }
      });
    }

    set({
      chapters: updatedChapters,
      factions: updatedFactions,
      provinces: updatedProvinces,
      officers: updatedOfficers
    });
    const chTitle = locale === 'en' ? ch.titleEn : ch.title;
    addLog(logMsg(locale, `📜 장 완료: ${chTitle}`, `📜 Chapter complete: ${chTitle}`), 'success');
    return true;
  },

  raidCity: (cityId) => {
    const { provinces, factions, playerFactionId, officers, addLog, locale } = get();
    const city = provinces.find(c => c.id === cityId);
    if (!city) {
      return { success: false, message: logMsg(locale, '도시 없음', 'City not found') };
    }
    const cityLabel = locale === 'en' ? city.nameEn : city.name;
    if (city.ownerFactionId === playerFactionId) {
      return { success: false, message: logMsg(locale, '자국 도시는 습격할 수 없습니다.', 'Cannot raid your own city.') };
    }
    const rel = getRelation(get().diplomacy, playerFactionId, city.ownerFactionId);
    if (rel?.status !== 'war') {
      return { success: false, message: logMsg(locale, '전쟁 상태에서만 습격 가능합니다.', 'Raids require a state of war.') };
    }

    const attackerFac = factions[playerFactionId];
    const defenderFac = factions[city.ownerFactionId];
    const atkPower = calcGarrisonPower(
      { ...city, defense: 30, garrisonOfficerIds: [] },
      officers,
      attackerFac.computeH100 + attackerFac.computeBlackwell * 2
    ) + attackerFac.computeH100 / 500;
    const defPower = calcGarrisonPower(city, officers, defenderFac.computeH100);

    if (atkPower <= defPower * 0.85) {
      addLog(
        logMsg(
          locale,
          `[${cityLabel}] 습격 실패 — 수비군 ${Math.round(defPower)} > 공격 ${Math.round(atkPower)}`,
          `[${cityLabel}] Raid failed — defense ${Math.round(defPower)} > attack ${Math.round(atkPower)}`
        ),
        'warning'
      );
      return { success: false, message: logMsg(locale, '습격 실패', 'Raid failed') };
    }

    const lootM = city.monthlyIncome / 100;
    const updatedFactions = { ...factions };
    updatedFactions[playerFactionId] = {
      ...updatedFactions[playerFactionId],
      capitalRunway: updatedFactions[playerFactionId].capitalRunway + lootM
    };
    const updatedProvinces = provinces.map(c =>
      c.id === cityId
        ? { ...c, unrest: Math.min(100, c.unrest + 10), development: Math.max(0, c.development - 3) }
        : c
    );
    set({ factions: updatedFactions, provinces: updatedProvinces });
    addLog(
      logMsg(locale, `[${cityLabel}] 습격 성공! 약탈 $${lootM.toFixed(1)}M`, `[${cityLabel}] Raid success! Loot $${lootM.toFixed(1)}M`),
      'success'
    );
    return { success: true, message: logMsg(locale, `습격 성공 +$${lootM.toFixed(1)}M`, `Raid success +$${lootM.toFixed(1)}M`) };
  },

  seizeCity: (cityId) => {
    const { provinces, factions, playerFactionId, officers, addLog, locale } = get();
    const city = provinces.find(c => c.id === cityId);
    if (!city) {
      return { success: false, message: logMsg(locale, '도시 없음', 'City not found') };
    }
    const cityLabel = locale === 'en' ? city.nameEn : city.name;
    if (city.ownerFactionId === playerFactionId) {
      return { success: false, message: logMsg(locale, '이미 점유 중입니다.', 'Already occupied.') };
    }
    const rel = getRelation(get().diplomacy, playerFactionId, city.ownerFactionId);
    if (rel?.status !== 'war') {
      return { success: false, message: logMsg(locale, '전쟁 상태에서만 점령 가능합니다.', 'Seizure requires a state of war.') };
    }

    const attackerFac = factions[playerFactionId];
    const defenderFac = factions[city.ownerFactionId];
    const atkPower =
      calcGarrisonPower({ ...city, defense: 0, garrisonOfficerIds: [] }, officers, 0) +
      attackerFac.computeH100 / 300 +
      attackerFac.computeBlackwell / 150;
    const defPower = calcGarrisonPower(city, officers, defenderFac.computeH100);

    if (atkPower <= defPower) {
      addLog(logMsg(locale, `[${cityLabel}] 점령 실패`, `[${cityLabel}] Seizure failed`), 'danger');
      return { success: false, message: logMsg(locale, '점령 실패 — 수비군이 강합니다.', 'Seizure failed — garrison too strong.') };
    }

    const updatedProvinces = provinces.map(c =>
      c.id === cityId
        ? { ...c, ownerFactionId: playerFactionId, garrisonOfficerIds: [], unrest: 40 }
        : c
    );
    set({ provinces: updatedProvinces });
    addLog(logMsg(locale, `🏴 [${cityLabel}] 점령!`, `🏴 [${cityLabel}] seized!`), 'success');
    return { success: true, message: logMsg(locale, `${cityLabel} 점령!`, `${cityLabel} seized!`) };
  },

  resetGame: () => {
    const { selectScenario, currentScenarioId } = get();
    selectScenario(currentScenarioId);
  },

  setDifficultyMode: (mode) => set({ difficultyMode: mode }),
  setShowGuideModal: (show) => set({ showGuideModal: show }),
  setShowGlossaryModal: (show) => set({ showGlossaryModal: show }),

  autoAssignOfficersToTasks: (options) => {
    const {
      strategy = 'stat_specialist',
      maxOfficersPerTask = 2,
      overwriteExisting = false
    } = options || {};

    const { tasks, officers, playerFactionId, locale, addLog } = get();
    const myOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId && !o.burnout);
    if (myOfficers.length === 0) return { count: 0 };

    // Track how many tasks each officer gets assigned in this run to avoid overloading a single officer
    const officerLoadMap: Record<string, number> = {};
    myOfficers.forEach(o => { officerLoadMap[o.id] = 0; });

    let targetTasks = [...tasks];

    // Priority first strategy sorts tasks by urgency before assigning
    if (strategy === 'priority_first') {
      const priorityOrder: Record<string, number> = { P0: 4, P1: 3, P2: 2, P3: 1 };
      const complexityOrder: Record<string, number> = { Critical: 4, Hard: 3, Medium: 2, Easy: 1 };

      targetTasks.sort((a, b) => {
        const pA = priorityOrder[a.priority || 'P2'] || 2;
        const pB = priorityOrder[b.priority || 'P2'] || 2;
        if (pA !== pB) return pB - pA;
        const cA = complexityOrder[a.complexity || 'Medium'] || 2;
        const cB = complexityOrder[b.complexity || 'Medium'] || 2;
        return cB - cA;
      });
    }

    let assignedCount = 0;

    const updatedTasks = targetTasks.map(task => {
      if (task.status === 'done') return task;
      if (!overwriteExisting && task.assignedOfficerIds.length > 0) {
        // Increment load for already assigned officers
        task.assignedOfficerIds.forEach(id => {
          if (officerLoadMap[id] !== undefined) officerLoadMap[id] += 1;
        });
        return task;
      }

      // Helper to compute relevant stat for a task type
      const getRelevantStat = (off: Officer): number => {
        if (task.type === 'Infrastructure') return off.stats.infraCompute;
        if (task.type === 'PostTraining' || task.type === 'Quantization') return off.stats.promptFineTuning;
        if (task.type === 'SOPDocs') return off.stats.sopDocs;
        if (task.type === 'SecurityAudit') return off.stats.sopDocs;
        return off.stats.architecture;
      };

      // Helper to check trait match
      const hasMatchingTrait = (off: Officer): boolean => {
        if (task.type === 'Infrastructure' && off.traits.includes('infra_wizard')) return true;
        if (task.type === 'PostTraining' && off.traits.includes('prompt_whisperer')) return true;
        if (task.type === 'SOPDocs' && off.traits.includes('sop_master')) return true;
        if (task.type === 'LegacyIntegration' && off.traits.includes('agent_architect')) return true;
        if (off.traits.includes('workaholic')) return true;
        return false;
      };

      // Score each officer according to chosen strategy
      const scoredOfficers = myOfficers.map(off => {
        const stat = getRelevantStat(off);
        const currentLoad = officerLoadMap[off.id] || 0;
        let score = 0;

        switch (strategy) {
          case 'stat_specialist':
            score = stat - currentLoad * 15;
            break;

          case 'trait_synergy':
            score = stat + (hasMatchingTrait(off) ? 45 : 0) - currentLoad * 15;
            break;

          case 'energy_balance':
            score = off.energy * 0.5 + off.loyalty * 0.3 + stat * 0.2 - currentLoad * 25;
            break;

          case 'rookie_growth':
            score = (100 - stat) + (off.onboardingPenaltySprints * 30) - currentLoad * 15;
            break;

          case 'priority_first':
            score = stat + (hasMatchingTrait(off) ? 20 : 0) - currentLoad * 20;
            break;

          default:
            score = stat - currentLoad * 15;
        }

        return { officer: off, score };
      });

      scoredOfficers.sort((a, b) => b.score - a.score);

      const picked = scoredOfficers
        .slice(0, Math.min(maxOfficersPerTask, scoredOfficers.length))
        .map(item => item.officer.id);

      if (picked.length > 0) {
        picked.forEach(id => {
          officerLoadMap[id] = (officerLoadMap[id] || 0) + 1;
        });
        assignedCount += 1;
        return {
          ...task,
          assignedOfficerIds: picked,
          status: 'in_progress' as AgileTaskStatus
        };
      }
      return task;
    });

    // Re-order updatedTasks back to original list order by id
    const taskMap = new Map(updatedTasks.map(t => [t.id, t]));
    const finalTasks = tasks.map(t => taskMap.get(t.id) || t);

    set({ tasks: finalTasks });

    const strategyNames: Record<AutoAssignStrategy, { ko: string; en: string }> = {
      stat_specialist: { ko: '🎯 최고 능력치 전문성 우선', en: '🎯 Stat Specialist First' },
      trait_synergy: { ko: '✨ 특성/특기 시너지 우선', en: '✨ Trait Synergy First' },
      priority_first: { ko: '🚨 P0/Critical 긴급 우선 집중', en: '🚨 P0/Critical Urgent First' },
      energy_balance: { ko: '⚡ 에너지/충성도 균형 배분', en: '⚡ Energy & Workload Balance' },
      rookie_growth: { ko: '🌱 신입/육성 장수 우선배치', en: '🌱 Rookie Onboarding & Growth' }
    };

    const stratTextKo = strategyNames[strategy]?.ko || strategy;
    const stratTextEn = strategyNames[strategy]?.en || strategy;

    addLog(
      logMsg(
        locale,
        `🤖 AI 어사인 [전략: ${stratTextKo}]: ${assignedCount}개 작업에 장수를 자동 배치했습니다.`,
        `🤖 AI Auto-Assign [Strategy: ${stratTextEn}]: Auto-assigned officers to ${assignedCount} task(s).`
      ),
      'success'
    );
    return { count: assignedCount };
  },

  autoConfigureRaciMatrix: () => {
    const { workPackages, officers, playerFactionId, locale, addLog } = get();
    const myOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId);
    if (myOfficers.length === 0) return { count: 0 };

    let configuredCount = 0;
    const updated = workPackages.map(wp => {
      const hasA = wp.raci.some(r => r.code === 'A');
      if (hasA) return wp;

      // Pick top architecture/leadership officer for Accountable
      const best = [...myOfficers].sort((a, b) => (b.stats.architecture + b.stats.orgComm) - (a.stats.architecture + a.stats.orgComm))[0];
      const second = [...myOfficers].sort((a, b) => b.stats.infraCompute - a.stats.infraCompute)[0];

      const newRaci = [...wp.raci];
      if (best) newRaci.push({ officerId: best.id, code: 'A' });
      if (second && second.id !== best?.id) newRaci.push({ officerId: second.id, code: 'R' });

      configuredCount += 1;
      return { ...wp, raci: newRaci };
    });

    set({ workPackages: updated });
    addLog(
      logMsg(
        locale,
        `🤖 AI 참모 보조: ${configuredCount}개 워크패키지에 RACI 매트릭스 책임을 자동 구성했습니다.`,
        `🤖 AI Advisor: Auto-configured RACI roles for ${configuredCount} work packages.`
      ),
      'success'
    );
    return { count: configuredCount };
  },

  autoStationCityGarrisons: () => {
    const { provinces, officers, playerFactionId, locale, addLog } = get();
    const myOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId);
    if (myOfficers.length === 0) return { count: 0 };

    let stationedCount = 0;
    const updatedProvinces = provinces.map(city => {
      if (city.ownerFactionId !== playerFactionId || city.garrisonOfficerIds.length > 0) return city;
      const unassigned = myOfficers.find(o => !o.cityId);
      if (unassigned) {
        stationedCount += 1;
        unassigned.cityId = city.id;
        return { ...city, garrisonOfficerIds: [unassigned.id] };
      }
      return city;
    });

    set({ provinces: updatedProvinces });
    addLog(
      logMsg(
        locale,
        `🤖 AI 참모 보조: ${stationedCount}개 거점에 수비대 장수를 자동 배치했습니다.`,
        `🤖 AI Advisor: Auto-stationed officers to ${stationedCount} garrisons.`
      ),
      'info'
    );
    return { count: stationedCount };
  },

  advanceSprint: () => {
    const { advanceDay } = get();
    for (let i = 0; i < 10; i++) {
      advanceDay();
    }
  }
}));

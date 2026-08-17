import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { AutoAssignStrategy } from '../../types/game';
import { playSound } from '../../utils/soundEngine';
import {
  Bot,
  Target,
  Sparkles,
  Siren,
  Activity,
  UserPlus,
  Check,
  X,
  CheckSquare
} from 'lucide-react';

interface AutoAssignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AutoAssignModal: React.FC<AutoAssignModalProps> = ({ isOpen, onClose }) => {
  const { locale, autoAssignOfficersToTasks } = useGameStore();

  const [strategy, setStrategy] = useState<AutoAssignStrategy>('stat_specialist');
  const [maxOfficersPerTask, setMaxOfficersPerTask] = useState<number>(2);
  const [overwriteExisting, setOverwriteExisting] = useState<boolean>(false);

  if (!isOpen) return null;

  const isKo = locale === 'ko';

  const strategies: {
    id: AutoAssignStrategy;
    titleKo: string;
    titleEn: string;
    icon: React.ReactNode;
    descKo: string;
    descEn: string;
    recommendKo: string;
    recommendEn: string;
    badgeColor: string;
  }[] = [
    {
      id: 'stat_specialist',
      titleKo: '🎯 최고 능력치 전문성 우선',
      titleEn: '🎯 Stat Specialist First',
      icon: <Target className="w-5 h-5 text-amber-400" />,
      descKo: '작업 유형(인프라, RLHF, 보안 등)에 가장 뛰어난 능력을 지닌 에이스 장수를 선발하여 배치합니다.',
      descEn: 'Assigns top-stat officers specialized in each task category (Infra, RLHF, Security, etc.).',
      recommendKo: '최고 속도로 빠르게 테스크 스토리를 완성하고자 할 때 추천',
      recommendEn: 'Recommended for maximum execution speed',
      badgeColor: 'border-amber-500/40 bg-amber-500/10 text-amber-300'
    },
    {
      id: 'trait_synergy',
      titleKo: '✨ 특성/특기 시너지 우선',
      titleEn: '✨ Trait Synergy First',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      descKo: '인프라 마법사, 프롬프트 속삭임, SOP 마스터 등 전용 특기를 가진 장수를 적재적소에 매칭시킵니다.',
      descEn: 'Prioritizes officers with special passive traits like Infra Wizard, Prompt Whisperer, or SOP Master.',
      recommendKo: '고유 특기 시너지 보너스를 극대화할 때 추천',
      recommendEn: 'Recommended to maximize passive trait synergy bonuses',
      badgeColor: 'border-purple-500/40 bg-purple-500/10 text-purple-300'
    },
    {
      id: 'priority_first',
      titleKo: '🚨 P0 / Critical 긴급 테스크 집중',
      titleEn: '🚨 P0 / Critical Urgent First',
      icon: <Siren className="w-5 h-5 text-rose-400" />,
      descKo: 'P0 우선순위 및 Critical 난이도의 위험 과제에 에이스 장수를 우선 집중하여 긴급 병목을 해소합니다.',
      descEn: 'Pours top talent into P0 and Critical tasks first to resolve high-risk bottlenecks.',
      recommendKo: '상위 차단 과제나 높은 난이도의 병목을 긴급 해결할 때 추천',
      recommendEn: 'Recommended to resolve urgent critical path bottlenecks',
      badgeColor: 'border-rose-500/40 bg-rose-500/10 text-rose-300'
    },
    {
      id: 'energy_balance',
      titleKo: '⚡ 에너지/충성도 균형 배분',
      titleEn: '⚡ Energy & Workload Balance',
      icon: <Activity className="w-5 h-5 text-emerald-400" />,
      descKo: '체력(에너지)과 충성도가 높은 장수를 중심으로 업무를 분산시켜 장수의 번아웃을 예방합니다.',
      descEn: 'Distributes tasks to high-energy and loyal officers to prevent individual burnout.',
      recommendKo: '장기 스프린트 동안 장수진의 체력과 번아웃을 관리할 때 추천',
      recommendEn: 'Recommended to manage officer fatigue over long sprint runs',
      badgeColor: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
    },
    {
      id: 'rookie_growth',
      titleKo: '🌱 신입 / 육성 장수 우선 배치',
      titleEn: '🌱 Rookie Onboarding & Growth',
      icon: <UserPlus className="w-5 h-5 text-cyan-400" />,
      descKo: '온보딩 페널티가 남아있거나 성장이 필요한 신규 영입 장수를 우선적으로 실무 과제에 가동합니다.',
      descEn: 'Gives priority to newly recruited officers with active onboarding penalties to accelerate growth.',
      recommendKo: '새로 영입한 장수들의 온보딩 페널티를 빠르게 해제할 때 추천',
      recommendEn: 'Recommended to rapidly clear onboarding penalties for new hires',
      badgeColor: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'
    }
  ];

  const handleRun = () => {
    playSound('click');
    autoAssignOfficersToTasks({
      strategy,
      maxOfficersPerTask,
      overwriteExisting
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="rotk-box max-w-2xl w-full p-6 rounded-2xl border-amber-500/50 shadow-2xl space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="font-black text-amber-400 text-lg flex items-center gap-2">
                {isKo ? '🤖 AI 장수 과제 자동 어사인 (Auto Officer Assignment)' : '🤖 AI Task Auto-Assign System'}
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                {isKo
                  ? '원하는 프로젝트 관리 전략 및 기준에 맞춰 소속 장수를 테스크에 최적 배치합니다.'
                  : 'Select your PM strategy and auto-assign officers according to target criteria.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="text-slate-400 hover:text-slate-100 p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Strategy Selection List */}
        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          <div className="text-xs font-bold text-slate-200 mb-1">
            {isKo ? '1. 어사인 전략 선택 (Strategy Selection)' : '1. Select Assignment Strategy'}
          </div>

          {strategies.map(item => {
            const isSelected = strategy === item.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  playSound('click');
                  setStrategy(item.id);
                }}
                className={`p-4 rounded-xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{item.icon}</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-100">
                        {isKo ? item.titleKo : item.titleEn}
                      </span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${item.badgeColor}`}>
                        {isKo ? item.recommendKo : item.recommendEn}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isKo ? item.descKo : item.descEn}
                    </p>
                  </div>
                </div>

                <div className="mt-1">
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      isSelected
                        ? 'bg-amber-500 border-amber-400 text-slate-950 font-bold'
                        : 'border-slate-700 bg-slate-950'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Options & Criteria Controls */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
          <div className="font-bold text-slate-200">
            {isKo ? '2. 세부 배치 기준 설정 (Assignment Criteria)' : '2. Detailed Criteria Options'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Max officers per task */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-semibold block">
                {isKo ? '👥 과제당 배치 장수 수' : '👥 Officers per task'}
              </label>
              <div className="flex items-center gap-2">
                {[1, 2].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setMaxOfficersPerTask(num);
                    }}
                    className={`flex-1 py-1.5 rounded-lg font-bold text-xs border transition ${
                      maxOfficersPerTask === num
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {num}{isKo ? '명 어사인' : ' Officer(s)'} {num === 2 ? (isKo ? '(권장)' : '(Rec)') : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Overwrite existing toggle */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-semibold block">
                {isKo ? '🔄 기존 배치 덮어쓰기' : '🔄 Existing Assignments'}
              </label>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setOverwriteExisting(!overwriteExisting);
                }}
                className={`w-full py-1.5 px-3 rounded-lg font-bold text-xs border flex items-center justify-center gap-2 transition ${
                  overwriteExisting
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                <CheckSquare className={`w-4 h-4 ${overwriteExisting ? 'text-rose-400' : 'text-slate-600'}`} />
                <span>
                  {overwriteExisting
                    ? (isKo ? '기존 어사인 무시하고 전체 재배치' : 'Overwrite & Reassign All')
                    : (isKo ? '미배치 과제만 신규 어사인' : 'Unassigned Tasks Only')}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-lg transition"
          >
            {isKo ? '취소' : 'Cancel'}
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-lg shadow-lg shadow-amber-500/20 flex items-center gap-2 transition"
          >
            <Bot className="w-4 h-4" />
            <span>{isKo ? '🚀 선택 전략으로 자동 어사인 실행' : '🚀 Execute Auto Assign'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

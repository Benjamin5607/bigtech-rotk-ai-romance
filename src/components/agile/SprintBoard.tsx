import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { AgileTaskStatus, AgileTaskType, RaciCode, PmpProcessGroup, DmaicStage } from '../../types/game';
import { playSound } from '../../utils/soundEngine';
import { OfficerPortrait } from '../common/OfficerPortrait';
import { RACI_CODE_LABELS, t } from '../../i18n/dictionary';
import { taskTitle as localizedTaskTitle, taskDesc as localizedTaskDesc } from '../../i18n/content';
import { PROCESS_GROUPS, DMAIC_STAGES } from '../../data/pmStandards';
import { Kanban, Plus, UserPlus, Bot } from 'lucide-react';
import { AutoAssignModal } from '../common/AutoAssignModal';

export const SprintBoard: React.FC = () => {
  const {
    locale,
    scenario,
    tasks,
    officers,
    playerFactionId,
    sprintNumber,
    dayInSprint,
    assignOfficerToTask,
    removeOfficerFromTask,
    moveTaskStatus,
    createNewTask,
    setTaskRaci
  } = useGameStore();

  const [assignModalTaskId, setAssignModalTaskId] = useState<string | null>(null);
  const [assignRaci, setAssignRaci] = useState<RaciCode>('R');
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [showAutoAssignModal, setShowAutoAssignModal] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [taskType, setTaskType] = useState<AgileTaskType>('Infrastructure');
  const [taskComplexity, setTaskComplexity] = useState<'Easy' | 'Medium' | 'Hard' | 'Critical'>('Medium');
  const [wbsCode, setWbsCode] = useState('');
  const [processGroup, setProcessGroup] = useState<PmpProcessGroup>('Executing');
  const [dmaicStage, setDmaicStage] = useState<DmaicStage>('Improve');
  const [priority, setPriority] = useState<'P0' | 'P1' | 'P2' | 'P3'>('P2');
  const [acceptance, setAcceptance] = useState('');
  const [storyPoints, setStoryPoints] = useState(5);

  const myOfficers = Object.values(officers).filter(o => o.factionId === playerFactionId);

  const handleAssignOfficer = (taskId: string, officerId: string) => {
    playSound('click');
    assignOfficerToTask(taskId, officerId, assignRaci);
  };

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    playSound('click');
    createNewTask({
      title: newTaskTitle,
      description: newTaskDesc,
      type: taskType,
      complexity: taskComplexity,
      wbsCode: wbsCode || undefined,
      processGroup,
      dmaicStage,
      priority,
      acceptanceCriteria: acceptance
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean),
      storyPoints
    });
    setShowNewTaskModal(false);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setAcceptance('');
    setWbsCode('');
  };

  const columns: { status: AgileTaskStatus; label: string; color: string }[] = [
    { status: 'todo', label: t('col_todo', locale), color: '#94a3b8' },
    { status: 'in_progress', label: t('col_in_progress', locale), color: '#3b82f6' },
    { status: 'review', label: t('col_review', locale), color: '#f59e0b' },
    { status: 'done', label: t('col_done', locale), color: '#10b981' }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <Kanban className="w-5 h-5" />
            {t('sprint_board_title', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1">{t('sprint_board_sub', locale)}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-mono">
            Sprint <span className="text-amber-400 font-bold">{sprintNumber}</span> ({dayInSprint}/10)
          </div>

          <button
            onClick={() => {
              playSound('click');
              setShowAutoAssignModal(true);
            }}
            className="px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs rounded-lg flex items-center gap-1.5 transition cursor-pointer"
            title={locale === 'ko' ? 'AI 참모가 전략에 맞춰 장수를 자동 어사인합니다' : 'Auto assign officers using custom strategy'}
          >
            <Bot className="w-4 h-4 text-emerald-400" />
            <span>{locale === 'ko' ? '🤖 자동 어사인 전략' : '🤖 Auto Assign Strategy'}</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setShowNewTaskModal(true);
            }}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            {t('task_new_pmp', locale)}
          </button>
        </div>
      </div>

      {/* Sprint Velocity & Retrospective Progress Bar */}
      {(() => {
        const finishedTasks = tasks.filter(t => t.status === 'done');
        const currentVelocity = finishedTasks.reduce((s, t) => s + (t.storyPoints || 0), 0);
        return (
          <div className="rotk-box p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 border border-amber-500/30 bg-amber-950/20">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 font-bold font-mono text-sm">
                Sprint {sprintNumber} ({dayInSprint}/10일)
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-100 text-sm">
                    {locale === 'ko' ? '🚀 스프린트 속도(Velocity) & 회고 보상 목표' : '🚀 Sprint Velocity & Retrospective Goal'}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${currentVelocity >= 10 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                    {currentVelocity} / 10 Story Points
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  {currentVelocity >= 10
                    ? (locale === 'ko' ? '🎉 이번 스프린트 완료 목표 달성! 스프린트 종료 시 혁신 지원금 +$40M 및 장수 사기/충성도 상승이 지급됩니다.' : '🎉 Velocity goal achieved! +$40M Innovation Bonus & Loyalty boost will be awarded at sprint end.')
                    : (locale === 'ko' ? '💡 테스크를 완료하여 10 Story Points를 채우면 스프린트 회고 시 $40M 보너스가 지급됩니다.' : '💡 Complete tasks to hit 10 Story Points for a $40M Retrospective Bonus at sprint end.')}
                </p>
              </div>
            </div>

            <div className="w-full md:w-48 bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (currentVelocity / 10) * 100)}%` }}
              />
            </div>
          </div>
        );
      })()}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.status);
          return (
            <div key={col.status} className="rotk-box p-4 rounded-xl flex flex-col min-h-[500px]">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <span className="font-bold text-xs text-slate-200">{col.label}</span>
                </div>
                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto">
                {colTasks.length === 0 && col.status === 'todo' && (
                  <p className="text-[11px] text-slate-500 italic px-1 py-2">
                    {locale === 'ko'
                      ? '시나리오 진행에 따라 백로그가 자동 유입됩니다. 하루를 진행하세요.'
                      : 'Backlog fills automatically as the scenario advances. Progress a day.'}
                  </p>
                )}
                {colTasks.map(task => {
                  const assignedOfficers = task.assignedOfficerIds.map(id => officers[id]).filter(Boolean);
                  return (
                    <div
                      key={task.id}
                      className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 hover:border-amber-500/50 transition space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-xs text-slate-100 leading-snug">{localizedTaskTitle(task, scenario.id, locale)}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono shrink-0 ${
                            task.complexity === 'Critical'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : task.complexity === 'Hard'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          }`}
                        >
                          {task.complexity}
                        </span>
                      </div>

                      {/* PMP meta chips */}
                      <div className="flex flex-wrap gap-1 text-[9px] font-mono">
                        {task.wbsCode && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
                            {t('task_wbs', locale)} {task.wbsCode}
                          </span>
                        )}
                        {task.priority && (
                          <span className="px-1.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300">
                            {task.priority}
                          </span>
                        )}
                        {task.dmaicStage && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300">
                            {task.dmaicStage}
                          </span>
                        )}
                        {task.processGroup && (
                          <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                            {task.processGroup}
                          </span>
                        )}
                        {task.storyPoints != null && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                            {task.storyPoints} SP
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-2">{localizedTaskDesc(task, scenario.id, locale)}</p>

                      {/* Task Completion Reward Badge */}
                      <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-500/30 flex items-center gap-1">
                        <span className="font-bold">🎁 완료 보상:</span>
                        <span>
                          {task.type === 'Infrastructure' ? 'H100+150, Blackwell+30, $15M' :
                           task.type === 'SecurityAudit' ? '기술부채 -5.0, SLA +0.3%' :
                           task.type === 'SOPDocs' ? '기술부채 -3.0, SOP 확립' :
                           task.type === 'PostTraining' ? '$25M 수입, 점유율 상승' :
                           task.type === 'LegacyIntegration' ? '$35M 계약, 기술부채 -4.0' :
                           '런웨이 +$20M, SLA +0.2%'}
                        </span>
                      </div>

                      {task.acceptanceCriteria && task.acceptanceCriteria.length > 0 && (
                        <div className="text-[10px] text-slate-500">
                          <div className="font-semibold text-slate-400 mb-0.5">{t('task_acceptance', locale)}</div>
                          <ul className="list-disc list-inside space-y-0.5">
                            {task.acceptanceCriteria.slice(0, 2).map((c, i) => (
                              <li key={i} className="truncate">{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400">
                          <span>Points</span>
                          <span className="text-amber-400 font-bold">
                            {task.completedPoints} / {task.requiredPoints}
                          </span>
                        </div>
                        <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-emerald-400 h-full rounded-full"
                            style={{ width: `${Math.min(100, (task.completedPoints / task.requiredPoints) * 100)}%` }}
                          />
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-900 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {assignedOfficers.map(off => {
                            const code = task.raci?.find(r => r.officerId === off.id)?.code;
                            return (
                              <div
                                key={off.id}
                                className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded border border-slate-800 text-[10px]"
                              >
                                {code && (
                                  <span
                                    className="w-4 h-4 rounded text-[8px] font-black flex items-center justify-center text-slate-950"
                                    style={{ backgroundColor: RACI_CODE_LABELS[code].color }}
                                  >
                                    {code}
                                  </span>
                                )}
                                <span className="text-slate-200 font-semibold">{off.name.split(' ')[0]}</span>
                                {off.onboardingPenaltySprints > 0 && (
                                  <span className="text-[8px] bg-rose-500 text-slate-950 font-bold px-1 rounded">P</span>
                                )}
                                <button
                                  onClick={() => {
                                    playSound('click');
                                    removeOfficerFromTask(task.id, off.id);
                                  }}
                                  className="text-slate-500 hover:text-rose-400 ml-0.5 font-bold"
                                >
                                  ✕
                                </button>
                              </div>
                            );
                          })}
                        </div>
                        <button
                          onClick={() => {
                            playSound('click');
                            setAssignModalTaskId(task.id);
                            setAssignRaci('R');
                          }}
                          className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/30 flex items-center gap-1 font-bold"
                        >
                          <UserPlus className="w-3 h-3" />
                          {t('task_raci_assign', locale)}
                        </button>
                      </div>

                      <div className="flex items-center justify-end gap-1 pt-1">
                        {col.status !== 'todo' && (
                          <button
                            onClick={() => {
                              const prev =
                                col.status === 'done' ? 'review' : col.status === 'review' ? 'in_progress' : 'todo';
                              moveTaskStatus(task.id, prev);
                            }}
                            className="text-[9px] text-slate-400 hover:text-slate-200"
                          >
                            ←
                          </button>
                        )}
                        {col.status !== 'done' && (
                          <button
                            onClick={() => {
                              const next =
                                col.status === 'todo' ? 'in_progress' : col.status === 'in_progress' ? 'review' : 'done';
                              moveTaskStatus(task.id, next);
                            }}
                            className="text-[9px] text-amber-400 font-bold"
                          >
                            →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Assign with RACI */}
      {assignModalTaskId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rotk-box max-w-lg w-full p-6 rounded-2xl border-amber-500/50 space-y-4">
            <h3 className="font-bold text-base text-amber-400">{t('task_raci_assign', locale)}</h3>
            <div className="flex gap-2">
              {(['R', 'A', 'C', 'I'] as RaciCode[]).map(code => (
                <button
                  key={code}
                  onClick={() => setAssignRaci(code)}
                  className={`flex-1 py-2 rounded font-black text-xs ${
                    assignRaci === code ? 'ring-2 ring-white' : 'opacity-70'
                  }`}
                  style={{ backgroundColor: RACI_CODE_LABELS[code].color, color: '#0f172a' }}
                >
                  {code}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400">
              {locale === 'ko' ? RACI_CODE_LABELS[assignRaci].ko : RACI_CODE_LABELS[assignRaci].en}
            </p>
            <div className="max-h-72 overflow-y-auto space-y-2">
              {myOfficers.map(off => (
                <div
                  key={off.id}
                  className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <OfficerPortrait officer={off} size="sm" />
                    <div>
                      <div className="font-bold text-slate-100">{off.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Infra {off.stats.infraCompute} · RLHF {off.stats.promptFineTuning} · Arch {off.stats.architecture}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      handleAssignOfficer(assignModalTaskId, off.id);
                      setTaskRaci(assignModalTaskId, off.id, assignRaci);
                      setAssignModalTaskId(null);
                    }}
                    className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded"
                  >
                    {t('assign', locale)} [{assignRaci}]
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => setAssignModalTaskId(null)}
              className="w-full py-2 bg-slate-800 text-slate-300 rounded text-xs font-semibold"
            >
              {t('close', locale)}
            </button>
          </div>
        </div>
      )}

      {/* PMP Create Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateTaskSubmit}
            className="rotk-box max-w-lg w-full my-6 p-6 rounded-2xl border-amber-500/50 space-y-3 text-xs"
          >
            <h3 className="font-bold text-base text-amber-400">{t('task_new_pmp', locale)}</h3>
            <input
              required
              placeholder={t('task_title_placeholder', locale)}
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <textarea
              rows={2}
              placeholder={t('task_desc_placeholder', locale)}
              value={newTaskDesc}
              onChange={e => setNewTaskDesc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder={`${t('task_wbs', locale)} (e.g. 1.3)`}
                value={wbsCode}
                onChange={e => setWbsCode(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-3 py-2 font-mono"
              />
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as typeof priority)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                {(['P0', 'P1', 'P2', 'P3'] as const).map(p => (
                  <option key={p} value={p}>
                    {t('task_priority', locale)} {p}
                  </option>
                ))}
              </select>
              <select
                value={taskType}
                onChange={e => setTaskType(e.target.value as AgileTaskType)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                <option value="Infrastructure">Infrastructure</option>
                <option value="PostTraining">PostTraining</option>
                <option value="SOPDocs">SOPDocs</option>
                <option value="LegacyIntegration">LegacyIntegration</option>
                <option value="SecurityAudit">SecurityAudit</option>
                <option value="Quantization">Quantization</option>
              </select>
              <select
                value={taskComplexity}
                onChange={e => setTaskComplexity(e.target.value as typeof taskComplexity)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Critical">Critical</option>
              </select>
              <select
                value={processGroup}
                onChange={e => setProcessGroup(e.target.value as PmpProcessGroup)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                {PROCESS_GROUPS.map(g => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <select
                value={dmaicStage}
                onChange={e => setDmaicStage(e.target.value as DmaicStage)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-2"
              >
                {DMAIC_STAGES.map(g => (
                  <option key={g} value={g}>
                    DMAIC: {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-slate-400 block mb-1">{t('task_acceptance', locale)} (1 line = 1 criterion)</label>
              <textarea
                rows={3}
                value={acceptance}
                onChange={e => setAcceptance(e.target.value)}
                placeholder="- Given X when Y then Z&#10;- Unit tests pass&#10;- Gate checklist signed"
                className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 font-mono"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">{t('task_story_points', locale)}</label>
              <input
                type="number"
                min={1}
                max={21}
                value={storyPoints}
                onChange={e => setStoryPoints(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 font-mono"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setShowNewTaskModal(false)} className="flex-1 py-2 bg-slate-800 rounded font-semibold">
                {t('cancel', locale)}
              </button>
              <button type="submit" className="flex-1 py-2 bg-amber-500 text-slate-950 font-bold rounded">
                {t('create', locale)}
              </button>
            </div>
          </form>
        </div>
      )}
      {/* Auto Assign Strategy Modal */}
      <AutoAssignModal
        isOpen={showAutoAssignModal}
        onClose={() => setShowAutoAssignModal(false)}
      />
    </div>
  );
};

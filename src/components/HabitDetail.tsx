import type { Habit } from '../types'
import { generateEncouragement } from '../utils/aiService'
import { getStageInfo, calcStreak, calcTotalDays, calcCompletionRate, isCheckedToday, TREE_STAGES, getNextStage } from '../utils/treeStages'
import TreeVisualization from './TreeVisualization'
import ProgressBar from './ProgressBar'
import StatCard from './StatCard'
import AIHabitDiagnosis from './AIHabitDiagnosis'

interface Props {
  habit: Habit
  onBack: () => void
  onCheckIn: (id: string) => void
  onDelete: (id: string) => void
}

export default function HabitDetail({ habit, onBack, onCheckIn, onDelete }: Props) {
  const totalDays = calcTotalDays(habit)
  const streak = calcStreak(habit)
  const completionRate = calcCompletionRate(habit)
  const stageInfo = getStageInfo(totalDays)
  const nextStage = getNextStage(stageInfo.stage)
  const checkedToday = isCheckedToday(habit)
  const encouragement = generateEncouragement(habit)

  // Calculate progress toward next stage
  const progressPercent = nextStage
    ? Math.min(100, Math.round(((totalDays - stageInfo.minCount) / (nextStage.minCount - stageInfo.minCount)) * 100))
    : 100

  const remainingToNext = nextStage ? Math.max(0, nextStage.minCount - totalDays) : 0

  const sortedRecords = [...habit.checkInRecords]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 14)

  return (
    <div className="animate-fade-in-up">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors mb-4"
      >
        <span>←</span>
        <span>返回首页</span>
      </button>

      {/* Main card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header showcase */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 px-6 pt-8 pb-6 text-center">
          <h2 className="text-xl font-bold text-gray-800">{habit.name}</h2>
          <p className="text-sm text-gray-500 mt-1">🎯 {habit.dailyGoal}</p>

          <div className="mt-4 flex justify-center">
            <TreeVisualization stage={stageInfo.stage} />
          </div>

          <p className="text-sm font-medium mt-3" style={{ color: stageInfo.color }}>
            {stageInfo.emoji} {stageInfo.label}阶段
          </p>
          <p className="text-xs text-gray-400 mt-1">{stageInfo.description}</p>
        </div>

        {/* Growth progress timeline */}
        <div className="px-6 py-5 border-b border-gray-50">
          <h3 className="text-sm font-bold text-gray-700 mb-3">📈 成长进度</h3>
          <div className="flex items-start justify-between mb-4 px-1">
            {TREE_STAGES.map((s) => {
              const isCompleted = totalDays >= s.minCount
              const isCurrent = s.stage === stageInfo.stage
              return (
                <div key={s.stage} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`
                      w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all
                      ${isCompleted
                        ? 'bg-green-100 ring-2 ring-green-400'
                        : 'bg-gray-100 ring-1 ring-gray-200'
                      }
                    `}
                  >
                    {isCompleted ? s.emoji : '·'}
                  </div>
                  <span
                    className={`text-[10px] leading-tight text-center ${
                      isCurrent
                        ? 'text-green-600 font-medium'
                        : isCompleted
                          ? 'text-green-500 font-medium'
                          : 'text-gray-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              )
            })}
          </div>
          {nextStage && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-gray-400">
                  距 {nextStage.emoji} {nextStage.label} 还需 {remainingToNext} 次打卡
                </span>
                <span className="text-[10px] text-gray-400">{progressPercent}%</span>
              </div>
              <ProgressBar value={progressPercent} color="from-green-400 to-emerald-400" />
            </div>
          )}
        </div>

        {/* Stats section */}
        <div className="px-6 py-5 border-b border-gray-50">
          <h3 className="text-sm font-bold text-gray-700 mb-3">📊 数据统计</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatCard icon="🌳" label="累计打卡" value={String(totalDays)} />
            <StatCard icon="🔥" label="连续天数" value={String(streak)} color="text-amber-500" />
            <StatCard icon="📊" label="完成率" value={`${completionRate}%`} color="text-blue-500" />
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-gray-400">总体完成率</span>
              <span className="text-[10px] text-gray-400">{completionRate}%</span>
            </div>
            <ProgressBar value={completionRate} color="from-blue-400 to-indigo-400" />
          </div>
        </div>

        {/* AI encouragement */}
        <div className="px-6 py-5 border-b border-gray-50">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-sm shadow-sm">🤖</span>
            <h3 className="text-sm font-bold text-gray-700">AI 智能鼓励</h3>
          </div>
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
            <div className="flex items-start gap-2">
              <span className="text-xl shrink-0">{encouragement.emoji}</span>
              <p className="text-sm text-amber-800 leading-relaxed">{encouragement.text}</p>
            </div>
          </div>
        </div>

        {/* AI diagnosis */}
        <AIHabitDiagnosis habit={habit} />

        {/* Check-in records */}
        <div className="px-6 py-5 border-b border-gray-50">
          <h3 className="text-sm font-bold text-gray-700 mb-3">📋 打卡记录</h3>
          {sortedRecords.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-3">还没有打卡记录，快来打卡吧！</p>
          ) : (
            <div className="max-h-48 overflow-y-auto space-y-1.5">
              {sortedRecords.map((record) => {
                const date = new Date(record.date)
                const weekday = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()]
                return (
                  <div
                    key={record.date}
                    className="bg-gray-50 rounded-xl px-4 py-2.5 flex items-center justify-between"
                  >
                    <span className="text-xs text-gray-500">
                      {record.date} 周{weekday}
                    </span>
                    <span className="text-xs text-green-600 font-medium">✅ 已打卡</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="px-6 py-6 space-y-3">
          <button
            onClick={() => onCheckIn(habit.id)}
            disabled={checkedToday}
            className={`
              w-full py-3 rounded-2xl text-sm font-medium transition-all flex items-center justify-center gap-2
              ${checkedToday
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm hover:shadow-md active:scale-[0.98]'
              }
            `}
          >
            {checkedToday ? (
              <>
                <span>✅</span>
                <span>今日已打卡</span>
              </>
            ) : (
              <>
                <span>🌿</span>
                <span>今日打卡</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              if (confirm('确定要删除这个习惯吗？小树会被连根拔起哦！')) {
                onDelete(habit.id)
              }
            }}
            className="w-full py-2.5 rounded-2xl text-sm text-red-400 hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
          >
            <span>🗑️</span>
            <span>删除此习惯</span>
          </button>
        </div>
      </div>
    </div>
  )
}

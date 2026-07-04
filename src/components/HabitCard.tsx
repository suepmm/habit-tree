import type { Habit } from '../types'
import TreeVisualization from './TreeVisualization'
import StatCard from './StatCard'
import AINudgeBubble from './AINudgeBubble'
import { getStageInfo, calcStreak, calcTotalDays, calcCompletionRate, isCheckedToday, getNextStage } from '../utils/treeStages'

interface Props {
  habit: Habit
  onCheckIn: (id: string) => void
  onClick: (id: string) => void
  onDelete: (id: string) => void
}

export default function HabitCard({ habit, onCheckIn, onClick, onDelete }: Props) {
  const totalDays = calcTotalDays(habit)
  const streak = calcStreak(habit)
  const completionRate = calcCompletionRate(habit)
  const stageInfo = getStageInfo(totalDays)
  const nextStage = getNextStage(stageInfo.stage)
  const checkedToday = isCheckedToday(habit)

  return (
    <div
      className="habit-card bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
      onClick={() => onClick(habit.id)}
    >
      <div className="relative bg-gradient-to-br from-green-50 via-emerald-50/50 to-teal-50/30 px-6 pt-5 pb-4">
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(habit.id) }}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full
                     bg-white/70 text-gray-400 hover:text-red-400 hover:bg-red-50
                     transition-all text-xs"
          title="删除习惯"
        >
          🗑️
        </button>

        <div className="flex items-center justify-between mb-3">
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ backgroundColor: stageInfo.color + '15', color: stageInfo.color }}
          >
            {stageInfo.emoji} {stageInfo.label}
          </span>
          {checkedToday && (
            <span className="text-xs bg-green-100 text-green-600 px-2.5 py-1 rounded-full font-medium">
              ✓ 今日已完成
            </span>
          )}
        </div>

        <div className="flex justify-center py-2">
          <TreeVisualization stage={stageInfo.stage} size="lg" />
        </div>

        <p className="text-center text-xs text-gray-400 mt-1">{stageInfo.description}</p>
        {nextStage && (
          <p className="text-center text-xs text-amber-500 mt-0.5">
            再打卡 {nextStage.minCount - totalDays} 次成长为 {nextStage.emoji} {nextStage.label}
          </p>
        )}
      </div>

      <div className="px-5 pb-5 pt-3">
        <h3 className="text-base font-bold text-gray-800 mb-0.5">{habit.name}</h3>
        <p className="text-xs text-gray-400 mb-3">🎯 {habit.dailyGoal}</p>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <StatCard icon="📅" label="累计打卡" value={`${totalDays}天`} />
          <StatCard icon="🔥" label="连续打卡" value={`${streak}天`} color="text-amber-600" />
          <StatCard icon="📊" label="完成率" value={`${completionRate}%`} color="text-blue-600" />
        </div>

        <AINudgeBubble habit={habit} />

        <button
          onClick={(e) => { e.stopPropagation(); onCheckIn(habit.id) }}
          disabled={checkedToday}
          className={`btn-check w-full py-2.5 rounded-xl text-sm font-medium transition-all mt-3
            ${checkedToday
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm shadow-green-200 hover:shadow-md hover:shadow-green-200'
            }`}
        >
          {checkedToday ? '✓ 今日已打卡' : '🌿 今日打卡'}
        </button>
      </div>
    </div>
  )
}

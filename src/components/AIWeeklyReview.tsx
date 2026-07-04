import { useMemo } from 'react'
import type { Habit } from '../types'
import { generateWeeklyReview } from '../utils/aiService'

interface Props {
  habits: Habit[]
}

/** AI 本周复盘卡片 */
export default function AIWeeklyReview({ habits }: Props) {
  const review = useMemo(() => generateWeeklyReview(habits), [habits])

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-purple-100 shadow-sm max-w-2xl mx-auto px-4 mb-6 animate-fade-in-up">
      {/* Header row */}
      <div className="flex items-center gap-3 mb-4">
        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white text-lg shadow-sm">🤖</span>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-gray-800">AI 本周复盘</h3>
          <p className="text-xs text-purple-400">来自习惯小树 AI 助手</p>
        </div>
        <span className="text-2xl flex-shrink-0">{review.emoji}</span>
      </div>

      {/* Stats row */}
      <div className="flex items-center flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-1.5 bg-purple-50 rounded-full px-3 py-1.5">
          <span className="text-xs">📈</span>
          <span className="text-xs text-purple-500">本周打卡</span>
          <span className="text-sm font-bold text-purple-600">{review.totalCheckIns} 次</span>
        </div>
        {review.bestHabit && (
          <div className="flex items-center gap-1.5 bg-green-50 rounded-full px-3 py-1.5">
            <span className="text-xs">✨</span>
            <span className="text-xs text-green-500">最佳习惯</span>
            <span className="text-sm font-bold text-green-600">{review.bestHabit}</span>
          </div>
        )}
        {review.worstHabit && (
          <div className="flex items-center gap-1.5 bg-amber-50 rounded-full px-3 py-1.5">
            <span className="text-xs">⚠️</span>
            <span className="text-xs text-amber-500">待提升</span>
            <span className="text-sm font-bold text-amber-600">{review.worstHabit}</span>
          </div>
        )}
      </div>

      {/* Summary text */}
      <p className="text-sm text-gray-600 leading-relaxed mb-4">{review.summary}</p>

      {/* Suggestions list */}
      {review.suggestions.length > 0 && (
        <div className="space-y-2 mb-4">
          {review.suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 text-purple-500 text-[11px] font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <p className="text-xs text-gray-500 leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      )}

      {/* Decorative bottom */}
      <div className="flex items-center gap-1.5 pt-2">
        <div className="h-px flex-1 bg-gradient-to-r from-purple-200/60 via-purple-100/30 to-transparent rounded" />
        <span className="text-xs text-purple-200">✨</span>
      </div>
    </div>
  )
}

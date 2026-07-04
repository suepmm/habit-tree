import { useMemo, useState } from 'react'
import type { Habit } from '../types'
import { generateHabitDiagnosis } from '../utils/aiService'

interface Props {
  habit: Habit
}

/** AI 习惯诊断面板 */
export default function AIHabitDiagnosis({ habit }: Props) {
  const [expanded, setExpanded] = useState(true)
  const diagnosis = useMemo(() => generateHabitDiagnosis(habit), [habit])

  return (
    <div className="px-6 py-5 border-b border-gray-50">
      {/* Header (clickable) */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-white text-sm shadow-sm">🤖</span>
          <div className="text-left">
            <h3 className="text-sm font-bold text-gray-800">AI 习惯诊断</h3>
            <p className="text-xs text-teal-500">AI 正在为你分析</p>
          </div>
        </div>
        <span className={`text-gray-400 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>

      {/* Expandable content */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-3">
          {/* Status card */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-100">
            <div className="flex items-center gap-2">
              <span className="text-lg">{diagnosis.emoji}</span>
              <p className="text-sm font-medium text-teal-800">{diagnosis.status}</p>
            </div>
          </div>

          {/* Highlights */}
          {diagnosis.highlights.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-xs">✅</span>
                <p className="text-xs font-medium text-green-600">做得好的地方</p>
              </div>
              {diagnosis.highlights.map((h, i) => (
                <p key={i} className="text-xs text-gray-600 leading-relaxed ml-5 mb-0.5">
                  {h}
                </p>
              ))}
            </div>
          )}

          {/* Concerns */}
          {diagnosis.concerns.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-xs">⚠️</span>
                <p className="text-xs font-medium text-amber-600">需要关注</p>
              </div>
              {diagnosis.concerns.map((c, i) => (
                <p key={i} className="text-xs text-gray-600 leading-relaxed ml-5 mb-0.5">
                  {c}
                </p>
              ))}
            </div>
          )}

          {/* Suggestions */}
          {diagnosis.suggestions.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-xs">💡</span>
                <p className="text-xs font-medium text-purple-600">AI 建议</p>
              </div>
              {diagnosis.suggestions.map((s, i) => (
                <p key={i} className="text-xs text-gray-600 leading-relaxed ml-5 mb-0.5">
                  {s}
                </p>
              ))}
            </div>
          )}

          {/* Footer attribution */}
          <p className="text-xs text-gray-400 text-center italic pt-1">
            — 来自习惯小树 AI 助手的温柔分析 —
          </p>
        </div>
      </div>
    </div>
  )
}

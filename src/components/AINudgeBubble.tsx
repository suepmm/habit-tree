import { useMemo } from 'react'
import type { Habit } from '../types'
import { generateNudgeMessage } from '../utils/aiService'

interface Props {
  habit: Habit
}

export default function AINudgeBubble({ habit }: Props) {
  const nudge = useMemo(() => generateNudgeMessage(habit), [habit])
  if (!nudge) return null

  return (
    <div className="mt-2 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg px-3 py-2 border border-orange-100/60 animate-fade-in-up">
      <div className="flex items-start gap-1.5">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-300 to-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-white text-[9px] font-bold">AI</span>
        </div>
        <p className="text-xs text-amber-700 leading-relaxed">{nudge.text}</p>
      </div>
    </div>
  )
}

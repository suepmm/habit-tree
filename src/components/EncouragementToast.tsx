import { useEffect, useState } from 'react'
import type { Encouragement } from '../types'

interface Props {
  encouragement: Encouragement | null
  visible: boolean
  onClose: () => void
}

/** 打卡成功后的鼓励语弹窗 */
export default function EncouragementToast({ encouragement, visible, onClose }: Props) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible && encouragement) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
        setTimeout(onClose, 300)
      }, 3500)
      return () => clearTimeout(timer)
    }
  }, [visible, encouragement, onClose])

  if (!encouragement) return null

  return (
    <div
      className={`
        fixed top-20 left-1/2 -translate-x-1/2 z-50
        transition-all duration-300 ease-out
        ${show ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}
      `}
    >
      <div className="bg-white rounded-2xl shadow-xl shadow-green-100/50 border border-green-100 px-6 py-4 max-w-sm mx-4">
        <div className="flex items-start gap-3">
          <span className="text-3xl animate-checkmark">{encouragement.emoji}</span>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              {encouragement.text}
            </p>
          </div>
          <button
            onClick={() => { setShow(false); onClose() }}
            className="text-gray-300 hover:text-gray-500 transition-colors"
          >
            ✕
          </button>
        </div>
        {/* 底部装饰 */}
        <div className="mt-3 flex items-center gap-1">
          <div className="h-0.5 flex-1 bg-gradient-to-r from-green-200 via-emerald-200 to-transparent rounded" />
          <span className="text-xs text-green-300">🌿</span>
        </div>
      </div>
    </div>
  )
}

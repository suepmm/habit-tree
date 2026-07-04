import { useState, useEffect, useCallback } from 'react'
import type { Habit, Encouragement } from './types'
import { loadHabits, saveHabits, getTodayStr, generateId } from './utils/storage'
import { getDefaultHabits } from './utils/defaultData'
import { isCheckedToday } from './utils/treeStages'
import { generateEncouragement, generateCreationEncouragement } from './utils/aiService'
import Dashboard from './components/Dashboard'
import CreateHabitModal from './components/CreateHabitModal'
import HabitDetail from './components/HabitDetail'
import EncouragementToast from './components/EncouragementToast'

/** 初始化数据：首次使用时加载默认示例 */
function initializeData(): Habit[] {
  const saved = loadHabits()
  if (saved.length > 0) return saved
  const defaults = getDefaultHabits()
  saveHabits(defaults)
  return defaults
}

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(initializeData)
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [toast, setToast] = useState<{ encouragement: Encouragement | null; visible: boolean }>({
    encouragement: null,
    visible: false,
  })

  // 每次数据变更时自动保存
  useEffect(() => {
    saveHabits(habits)
  }, [habits])

  /** 打卡操作（使用 AI 增强鼓励语） */
  const handleCheckIn = useCallback((id: string) => {
    setHabits((prev) => {
      return prev.map((h) => {
        if (h.id !== id) return h
        if (isCheckedToday(h)) return h

        // 打卡后的新状态，用于生成鼓励语
        const updatedHabit: Habit = {
          ...h,
          checkInRecords: [...h.checkInRecords, { date: getTodayStr() }],
        }
        const encouragement = generateEncouragement(updatedHabit)
        setToast({ encouragement, visible: true })

        return updatedHabit
      })
    })
  }, [])

  /** 创建习惯（使用 AI 鼓励语） */
  const handleCreate = useCallback((name: string, description: string, dailyGoal: string) => {
    const newHabit: Habit = {
      id: generateId(),
      name,
      description,
      dailyGoal,
      createdAt: getTodayStr(),
      checkInRecords: [],
    }
    setHabits((prev) => [newHabit, ...prev])

    const encouragement = generateCreationEncouragement(name)
    setToast({ encouragement, visible: true })
  }, [])

  /** 删除习惯 */
  const handleDelete = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id))
    if (selectedHabitId === id) setSelectedHabitId(null)
  }, [selectedHabitId])

  /** 关闭鼓励语弹窗 */
  const closeToast = useCallback(() => {
    setToast({ encouragement: null, visible: false })
  }, [])

  // 获取当前选中的习惯
  const selectedHabit = habits.find((h) => h.id === selectedHabitId) || null

  return (
    <div className="min-h-screen">
      {/* 鼓励语弹窗 */}
      <EncouragementToast
        encouragement={toast.encouragement}
        visible={toast.visible}
        onClose={closeToast}
      />

      {/* 创建习惯弹窗（含 AI 推荐和拆解） */}
      <CreateHabitModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreate}
      />

      {/* 页面内容 */}
      <main className="max-w-5xl mx-auto px-4">
        {selectedHabit ? (
          <HabitDetail
            habit={selectedHabit}
            onBack={() => setSelectedHabitId(null)}
            onCheckIn={handleCheckIn}
            onDelete={handleDelete}
          />
        ) : (
          <Dashboard
            habits={habits}
            onCheckIn={handleCheckIn}
            onCardClick={setSelectedHabitId}
            onDelete={handleDelete}
            onCreateClick={() => setShowCreateModal(true)}
          />
        )}
      </main>
    </div>
  )
}

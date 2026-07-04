import type { Habit, TreeStageInfo, TreeStage } from '../types'

/** 所有可能的成长阶段 */
export const TREE_STAGES: TreeStageInfo[] = [
  {
    stage: 'seed',
    label: '种子',
    emoji: '🌰',
    minCount: 0,
    description: '一颗小小的种子，等待发芽...',
    color: '#92400e',
  },
  {
    stage: 'sprout',
    label: '发芽',
    emoji: '🌱',
    minCount: 1,
    description: '小芽破土而出，充满希望！',
    color: '#65a30d',
  },
  {
    stage: 'seedling',
    label: '幼苗',
    emoji: '🪴',
    minCount: 3,
    description: '幼苗正在茁壮成长！',
    color: '#16a34a',
  },
  {
    stage: 'sapling',
    label: '小树',
    emoji: '🌳',
    minCount: 6,
    description: '已经是一棵小树了，继续加油！',
    color: '#15803d',
  },
  {
    stage: 'tree',
    label: '大树',
    emoji: '🌲',
    minCount: 11,
    description: '大树参天，坚持的力量真伟大！',
    color: '#166534',
  },
]

/** 根据打卡次数获取当前阶段 */
export function getStageInfo(checkInCount: number): TreeStageInfo {
  let current = TREE_STAGES[0]
  for (const stage of TREE_STAGES) {
    if (checkInCount >= stage.minCount) {
      current = stage
    }
  }
  return current
}

/** 获取下一阶段信息 */
export function getNextStage(currentStage: TreeStage): TreeStageInfo | null {
  const idx = TREE_STAGES.findIndex((s) => s.stage === currentStage)
  if (idx < TREE_STAGES.length - 1) {
    return TREE_STAGES[idx + 1]
  }
  return null
}

/** 计算连续打卡天数 */
export function calcStreak(habit: Habit): number {
  const sortedDates = [...habit.checkInRecords]
    .map((r) => r.date)
    .sort()
    .reverse()

  if (sortedDates.length === 0) return 0

  let streak = 0
  let checkDate = new Date()

  // 如果今天没有打卡，从昨天开始算
  const today = getTodayStr()
  if (sortedDates[0] !== today) {
    checkDate.setDate(checkDate.getDate() - 1)
  }

  for (const dateStr of sortedDates) {
    const expected = formatDate(checkDate)
    if (dateStr === expected) {
      streak++
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

/** 计算累计打卡天数 */
export function calcTotalDays(habit: Habit): number {
  return habit.checkInRecords.length
}

/** 计算完成率 */
export function calcCompletionRate(habit: Habit): number {
  const created = new Date(habit.createdAt)
  const today = new Date()
  const daysSinceCreation = Math.max(
    1,
    Math.ceil((today.getTime() - created.getTime()) / (1000 * 60 * 60 * 24))
  )
  return Math.min(100, Math.round((habit.checkInRecords.length / daysSinceCreation) * 100))
}

/** 判断今天是否已打卡 */
export function isCheckedToday(habit: Habit): boolean {
  const today = getTodayStr()
  return habit.checkInRecords.some((r) => r.date === today)
}

/** 格式化日期为 YYYY-MM-DD */
function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** 获取今天日期字符串 */
function getTodayStr(): string {
  return formatDate(new Date())
}

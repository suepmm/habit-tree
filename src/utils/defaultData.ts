import type { Habit } from '../types'

/** 默认示例习惯数据，方便展示效果 */
export function getDefaultHabits(): Habit[] {
  const today = new Date()
  const fmt = (d: Date) => {
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // 辅助：生成过去 N 天的日期（跳过今天，确保可以立即打卡体验）
  const pastDays = (n: number, skipToday: boolean = true): string[] => {
    const dates: string[] = []
    let count = 0
    for (let i = 1; count < n; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (skipToday || i > 1) {
        dates.push(fmt(d))
        count++
      }
    }
    return dates
  }

  return [
    {
      id: 'demo-1',
      name: '每日阅读',
      description: '每天阅读至少 20 分钟，拓宽视野',
      dailyGoal: '阅读 20 分钟',
      createdAt: fmt(new Date(today.getTime() - 15 * 86400000)),
      checkInRecords: [
        ...pastDays(12, true).slice(0, 12), // 12 天连续打卡
      ].map((date) => ({ date })),
    },
    {
      id: 'demo-2',
      name: '早睡计划',
      description: '每晚 23:30 前入睡，保证充足睡眠',
      dailyGoal: '23:30 前睡觉',
      createdAt: fmt(new Date(today.getTime() - 8 * 86400000)),
      checkInRecords: [
        ...pastDays(5, true).slice(0, 5), // 5 天打卡
      ].map((date) => ({ date })),
    },
    {
      id: 'demo-3',
      name: '喝水提醒',
      description: '每天喝满 8 杯水，保持身体水分',
      dailyGoal: '喝 8 杯水',
      createdAt: fmt(new Date(today.getTime() - 3 * 86400000)),
      checkInRecords: [
        ...pastDays(2, true).slice(0, 2), // 2 天打卡（发芽阶段）
      ].map((date) => ({ date })),
    },
  ]
}

/** 推荐习惯列表 */
export const RECOMMENDED_HABITS = [
  { name: '每天阅读 20 分钟', description: '拓宽视野，增长知识', dailyGoal: '阅读 20 分钟' },
  { name: '每天背 10 个单词', description: '日积月累，词汇量大增', dailyGoal: '背 10 个单词' },
  { name: '每天喝 8 杯水', description: '保持身体水分充足', dailyGoal: '喝 8 杯水' },
  { name: '每晚 23:30 前睡觉', description: '养成规律作息，精力充沛', dailyGoal: '23:30 前睡觉' },
  { name: '每天运动 15 分钟', description: '锻炼身体，保持活力', dailyGoal: '运动 15 分钟' },
]

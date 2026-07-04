import type { Habit } from '../types'

const STORAGE_KEY = 'habit-tree-data'

/** 从 localStorage 加载习惯数据 */
export function loadHabits(): Habit[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data) as Habit[]
  } catch {
    console.error('加载数据失败，已重置')
    return []
  }
}

/** 保存习惯数据到 localStorage */
export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
}

/** 判断是否为今天（YYYY-MM-DD） */
export function isToday(dateStr: string): boolean {
  return dateStr === getTodayStr()
}

/** 获取今天日期字符串 YYYY-MM-DD */
export function getTodayStr(): string {
  const d = new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** 生成唯一 ID */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

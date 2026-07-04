/** 单次打卡记录 */
export interface CheckInRecord {
  date: string // YYYY-MM-DD
}

/** 成长阶段枚举 */
export type TreeStage = 'seed' | 'sprout' | 'seedling' | 'sapling' | 'tree'

/** 成长阶段信息 */
export interface TreeStageInfo {
  stage: TreeStage
  label: string
  emoji: string
  minCount: number
  description: string
  color: string
}

/** 习惯数据结构 */
export interface Habit {
  id: string
  name: string
  description: string
  dailyGoal: string
  createdAt: string // YYYY-MM-DD
  checkInRecords: CheckInRecord[]
}

/** 鼓励语 */
export interface Encouragement {
  text: string
  emoji: string
}

/** AI 推荐习惯 */
export interface AIRecommendedHabit {
  name: string
  dailyGoal: string
  reason: string
  difficulty: 'easy' | 'medium' | 'hard'
}

/** AI 目标类型 */
export type AIGoalCategory = 'study' | 'health' | 'emotion' | 'exercise' | 'sleep'

export interface AIGoalCategoryInfo {
  key: AIGoalCategory
  label: string
  emoji: string
  description: string
}

/** AI 习惯诊断结果 */
export interface AIHabitDiagnosis {
  status: string
  highlights: string[]
  concerns: string[]
  suggestions: string[]
  emoji: string
}

/** AI 周复盘结果 */
export interface AIWeeklyReview {
  totalCheckIns: number
  summary: string
  bestHabit: string | null
  worstHabit: string | null
  suggestions: string[]
  emoji: string
}

/** AI 防放弃提醒 */
export interface AINudgeMessage {
  text: string
  emoji: string
}

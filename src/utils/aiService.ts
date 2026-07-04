/**
 * AI 服务层 — 前端模拟 AI 功能
 *
 * 所有 AI 文案封装在此文件中。
 * 目前使用规则函数生成结果，后续可替换为真实 AI API。
 *
 * 导出函数：
 * - generateEncouragement()  打卡鼓励语
 * - generateHabitSuggestions() 按目标类型推荐习惯
 * - generateGoalBreakdown() 大目标拆解为小习惯
 * - generateHabitDiagnosis() 习惯诊断分析
 * - generateWeeklyReview() 本周复盘总结
 * - generateNudgeMessage() 防放弃提醒
 */

import type {
  Habit, Encouragement, AIRecommendedHabit, AIGoalCategory,
  AIGoalCategoryInfo, AIHabitDiagnosis, AIWeeklyReview, AINudgeMessage,
} from '../types'
import { getStageInfo, calcStreak, calcTotalDays, calcCompletionRate, isCheckedToday } from './treeStages'


// ============================================================
//  1. AI 目标类型分类
// ============================================================

export const AI_GOAL_CATEGORIES: AIGoalCategoryInfo[] = [
  { key: 'study', label: '学习提升', emoji: '📚', description: '阅读、记忆、复盘、技能提升' },
  { key: 'health', label: '健康生活', emoji: '💚', description: '喝水、饮食、养生、健康习惯' },
  { key: 'emotion', label: '情绪管理', emoji: '🧘', description: '冥想、感恩、日记、心态调节' },
  { key: 'exercise', label: '运动锻炼', emoji: '🏃', description: '跑步、健身、拉伸、日常运动' },
  { key: 'sleep', label: '作息改善', emoji: '🌙', description: '早睡、早起、规律作息、睡眠质量' },
]

// ============================================================
//  2. AI 推荐习惯（按目标类型）
// ============================================================

const HABIT_SUGGESTIONS: Record<AIGoalCategory, AIRecommendedHabit[][]> = {
  study: [
    [
      { name: '每天阅读 20 分钟', dailyGoal: '阅读 20 分钟', reason: '阅读是知识最好的阳光，从每天一小段开始，小树会慢慢长高。', difficulty: 'easy' },
      { name: '每天背 10 个单词', dailyGoal: '背 10 个单词', reason: '这个目标比较轻量，适合从低压力的小任务开始建立稳定习惯。', difficulty: 'easy' },
      { name: '每天复盘今日学习', dailyGoal: '复盘 10 分钟', reason: '复盘是知识的根系，帮小树扎根更深。', difficulty: 'medium' },
    ],
    [
      { name: '每天听一节网课', dailyGoal: '听课 30 分钟', reason: '每天吸收一点新知识，小树会不断长出新的枝叶。', difficulty: 'medium' },
      { name: '每天写学习笔记', dailyGoal: '写 200 字笔记', reason: '把学到的东西记下来，就像给小树浇水，让知识真正沉淀。', difficulty: 'medium' },
      { name: '每天练习编程 1 小时', dailyGoal: '编程 60 分钟', reason: '技能需要持续练习，每天一行代码都是小树的新芽。', difficulty: 'hard' },
    ],
  ],
  health: [
    [
      { name: '每天喝 8 杯水', dailyGoal: '喝满 8 杯水', reason: '水分是小树生长的基础，也是最简单的起步习惯。', difficulty: 'easy' },
      { name: '每天吃一份水果', dailyGoal: '吃 1 份水果', reason: '用最小的努力给身体补充维生素，小树也需要均衡的养分。', difficulty: 'easy' },
      { name: '每天少刷手机 30 分钟', dailyGoal: '减少屏幕时间 30 分钟', reason: '减少不必要的屏幕时间，给身体更多休息空间。', difficulty: 'medium' },
    ],
    [
      { name: '每天记录饮食', dailyGoal: '记录三餐', reason: '记录是觉察的第一步，帮你看到自己的饮食习惯。', difficulty: 'medium' },
      { name: '每天饭后散步 15 分钟', dailyGoal: '散步 15 分钟', reason: '饭后散步促进消化，也是给小树最温和的阳光。', difficulty: 'easy' },
      { name: '每天控制零食摄入', dailyGoal: '零食不超过 1 份', reason: '适度控制是健康小树生长的关键修剪。', difficulty: 'medium' },
    ],
  ],
  emotion: [
    [
      { name: '每天写 3 件感恩的事', dailyGoal: '写 3 件感恩的事', reason: '感恩是小树的阳光，让内心充满温暖的能量。', difficulty: 'easy' },
      { name: '每天冥想 5 分钟', dailyGoal: '冥想 5 分钟', reason: '短暂的安静时间，像给小树浇一次温水，帮助它稳定生长。', difficulty: 'easy' },
      { name: '每天写情绪日记', dailyGoal: '写日记 10 分钟', reason: '写下情绪是自我觉察的根系，让小树更稳。', difficulty: 'medium' },
    ],
    [
      { name: '每天对一个人微笑', dailyGoal: '对 1 个人微笑', reason: '小小的善意是最好的人际阳光，自己也跟着温暖。', difficulty: 'easy' },
      { name: '每天做一件让自己开心的事', dailyGoal: '做 1 件开心的事', reason: '取悦自己不是自私，是小树获得快乐的雨水。', difficulty: 'easy' },
      { name: '每天练习深呼吸', dailyGoal: '深呼吸 3 分钟', reason: '深呼吸是小树光合作用的节奏，让身心同步放松。', difficulty: 'easy' },
    ],
  ],
  exercise: [
    [
      { name: '每天拉伸 10 分钟', dailyGoal: '拉伸 10 分钟', reason: '拉伸是最温和的运动，像小树在早晨舒展枝叶。', difficulty: 'easy' },
      { name: '每天走路 8000 步', dailyGoal: '走满 8000 步', reason: '步行是最自然的运动方式，小树在微风中轻轻摇摆。', difficulty: 'easy' },
      { name: '每天做 15 分钟居家运动', dailyGoal: '运动 15 分钟', reason: '在家就能完成的轻量运动，给小树充足的锻炼。', difficulty: 'medium' },
    ],
    [
      { name: '每天跑步 3 公里', dailyGoal: '跑步 3 公里', reason: '跑步让小树的根系更深更稳，是中等强度的优质习惯。', difficulty: 'medium' },
      { name: '每天做 50 个深蹲', dailyGoal: '50 个深蹲', reason: '深蹲是小树的抗风训练，让树干更结实。', difficulty: 'hard' },
      { name: '每天跳绳 10 分钟', dailyGoal: '跳绳 10 分钟', reason: '跳绳是高效的有氧运动，小树在运动中变得更强壮。', difficulty: 'medium' },
    ],
  ],
  sleep: [
    [
      { name: '每晚 23:30 前睡觉', dailyGoal: '23:30 前睡觉', reason: '规律作息是小树生长最重要的土壤，先从固定时间开始。', difficulty: 'medium' },
      { name: '睡前 30 分钟不看手机', dailyGoal: '睡前不看手机', reason: '减少蓝光刺激，让小树在安静中安稳入睡。', difficulty: 'easy' },
      { name: '每天固定时间起床', dailyGoal: '7:00 起床', reason: '固定起床时间是作息小树的根，稳定才能生长。', difficulty: 'medium' },
    ],
    [
      { name: '睡前读 10 分钟纸质书', dailyGoal: '读纸质书 10 分钟', reason: '用纸质书替代手机，给小树最温柔的入睡仪式。', difficulty: 'easy' },
      { name: '每天午休 20 分钟', dailyGoal: '午休 20 分钟', reason: '短暂的午休像午后的小雨，让小树恢复活力。', difficulty: 'easy' },
      { name: '每天记录睡眠时间', dailyGoal: '记录入睡和起床时间', reason: '记录是改善的第一步，帮你找到最佳作息节奏。', difficulty: 'easy' },
    ],
  ],
}

/** 根据目标类型推荐 3 个习惯 */
export function generateHabitSuggestions(category: AIGoalCategory): AIRecommendedHabit[] {
  const pools = HABIT_SUGGESTIONS[category]
  return pools[Math.floor(Math.random() * pools.length)]
}

// ============================================================
//  3. AI 目标拆解
// ============================================================

const GOAL_BREAKDOWN_MAP: Record<string, AIRecommendedHabit[]> = {
  英语: [
    { name: '每天背 10 个单词', dailyGoal: '背 10 个单词', reason: '词汇量是英语的根系，每天浇水一点一点积累。', difficulty: 'easy' },
    { name: '每天听 10 分钟英语', dailyGoal: '听英语 10 分钟', reason: '磨耳朵是英语的阳光，让语感自然生长。', difficulty: 'easy' },
    { name: '每天用英语写一句话', dailyGoal: '写 1 句英语', reason: '输出是最好的肥料，让英语从被动变为主动。', difficulty: 'medium' },
  ],
  减肥: [
    { name: '每天运动 30 分钟', dailyGoal: '运动 30 分钟', reason: '运动是燃烧的阳光，帮小树消耗多余养分。', difficulty: 'medium' },
    { name: '每天喝水 8 杯', dailyGoal: '喝满 8 杯水', reason: '充足的水分促进新陈代谢，是小树生长的基础。', difficulty: 'easy' },
    { name: '每天记录饮食热量', dailyGoal: '记录三餐热量', reason: '记录带来觉察，看清自己的饮食习惯。', difficulty: 'medium' },
  ],
  早睡: [
    { name: '每晚 23:00 前上床', dailyGoal: '23:00 前上床', reason: '固定上床时间是作息小树的主干。', difficulty: 'medium' },
    { name: '睡前 30 分钟不看手机', dailyGoal: '睡前不看手机', reason: '减少蓝光刺激，让小树在安静中入睡。', difficulty: 'easy' },
    { name: '起床后喝一杯温水', dailyGoal: '起床喝水', reason: '晨起一杯水是小树迎接第一缕阳光的仪式。', difficulty: 'easy' },
  ],
  健身: [
    { name: '每天做 20 分钟力量训练', dailyGoal: '力量训练 20 分钟', reason: '力量训练是小树的抗风练习，让根基更稳。', difficulty: 'medium' },
    { name: '每天吃够蛋白质', dailyGoal: '每餐有蛋白质', reason: '蛋白质是肌肉小树生长的土壤。', difficulty: 'medium' },
    { name: '每天拉伸 10 分钟', dailyGoal: '拉伸 10 分钟', reason: '拉伸是预防受伤的最好修剪，保持小树柔韧。', difficulty: 'easy' },
  ],
  学习: [
    { name: '每天专注学习 1 小时', dailyGoal: '专注学习 60 分钟', reason: '深度专注是知识小树光合作用的核心。', difficulty: 'medium' },
    { name: '每天做 10 道练习题', dailyGoal: '做 10 道题', reason: '练习是巩固的根系，让知识牢牢扎根。', difficulty: 'medium' },
    { name: '每天复习前一天内容', dailyGoal: '复习 15 分钟', reason: '及时复习防止遗忘，给小树最及时的浇水。', difficulty: 'easy' },
  ],
  减压: [
    { name: '每天冥想 10 分钟', dailyGoal: '冥想 10 分钟', reason: '冥想是小树的深层浇灌，让根系更深。', difficulty: 'easy' },
    { name: '每天散步 20 分钟', dailyGoal: '散步 20 分钟', reason: '自然中的散步是最好的减压阳光。', difficulty: 'easy' },
    { name: '每天写 3 件开心的事', dailyGoal: '写 3 件开心的事', reason: '记录快乐是正向循环的种子。', difficulty: 'easy' },
  ],
}

const DEFAULT_BREAKDOWN: AIRecommendedHabit[] = [
  { name: '每天完成一个 5 分钟微习惯', dailyGoal: '5 分钟微习惯', reason: '从最小单位开始，让小树破土而出。', difficulty: 'easy' },
  { name: '每天固定时间执行', dailyGoal: '固定时间执行', reason: '固定时间是习惯的根系，稳定性最重要。', difficulty: 'easy' },
  { name: '每天记录执行情况', dailyGoal: '记录执行情况', reason: '记录让进步可见，像小树每年长一圈年轮。', difficulty: 'easy' },
]

/** 将大目标拆解为 3 个可执行的小习惯 */
export function generateGoalBreakdown(goal: string): AIRecommendedHabit[] {
  for (const [keyword, habits] of Object.entries(GOAL_BREAKDOWN_MAP)) {
    if (goal.includes(keyword)) return habits
  }
  return DEFAULT_BREAKDOWN
}

// ============================================================
//  4. AI 打卡鼓励语（增强版）
// ============================================================

const ENHANCED_STREAK_TEMPLATES: Record<string, string[]> = {
  first: [
    '第 1 次打卡完成！{habit}的种子已经埋下，真正的改变从今天开始。',
    '种子破土了！{habit}的第一滴水已浇下，小树正在悄悄醒来。',
  ],
  low: [
    '今天完成了{habit}，小树悄悄长出了一片新叶子。坚持的感觉正在变得具体。',
    '{habit}又坚持了一天！小树正在安静地积蓄力量，每一片叶子都算数。',
    '完成了{habit}打卡！不用每天都很完美，只要今天来了就是胜利。',
  ],
  mid: [
    '你已经连续{days}天{habit}啦，规律节奏的小树正在稳定生长。',
    '连续{days}天！{habit}的小树已经有了自己的节奏，继续保持这份稳定的阳光。',
    '{habit}坚持了{days}天了！这棵小树的根系越来越深，正在变成你生活的一部分。',
  ],
  high: [
    '连续{days}天{habit}！小树已经枝繁叶茂，你的毅力正在变成一片森林。',
    '{habit}连续{days}天打卡！这已经不仅仅是一个习惯，而是一种力量。',
  ],
  milestone: [
    '连续{days}天！{habit}的小树已经长成了一棵大树，你用行动证明了坚持的力量。',
    '{days}天的{habit}！你的小树已经成为一片风景，每一个路过的人都能看到你的坚持。',
  ],
}

const HABIT_NAME_TEMPLATES: Record<string, string[]> = {
  阅读: ['多读书，小树会开出知识的花！{extra}', '阅读是最好的浇灌，知识是阳光。{extra}'],
  早睡: ['早睡早起，小树会更有精神！{extra}', '好睡眠是最好的土壤。{extra}'],
  运动: ['运动让小树更加茁壮！{extra}', '你的能量就是小树的阳光。{extra}'],
  喝水: ['今天的水分充足，小树喝饱了！{extra}', '一杯水就是一片叶。{extra}'],
  背单词: ['每个单词都是一片新叶子！{extra}', '词汇量的积累就像小树长高。{extra}'],
  跑步: ['跑步让小树的根系更深！{extra}', '奔跑的脚步是最好的养分。{extra}'],
  冥想: ['冥想是小树的深层浇灌！{extra}', '内心的宁静是小树最好的阳光。{extra}'],
  写日记: ['日记是小树成长的年轮！{extra}', '记录下来的每一天都算数。{extra}'],
}

/** 获取阶段相关词 */
function getStageWord(stage: string): string {
  const map: Record<string, string> = {
    seed: '种子', sprout: '发芽', seedling: '幼苗',
    sapling: '小树', tree: '大树',
  }
  return map[stage] || '小树'
}

/** 生成增强版鼓励语 */
export function generateEncouragement(habit: Habit): Encouragement {
  const streak = calcStreak(habit) + 1 // 即将变成的天数
  const total = calcTotalDays(habit) + 1
  const stageInfo = getStageInfo(total)

  // 1. 选择模板层级
  let poolKey: string
  if (streak === 1) poolKey = 'first'
  else if (streak < 3) poolKey = 'low'
  else if (streak < 7) poolKey = 'mid'
  else if (streak < 14) poolKey = 'mid'
  else if (streak < 21) poolKey = 'high'
  else poolKey = 'milestone'

  const pool = ENHANCED_STREAK_TEMPLATES[poolKey]
  let text = pool[Math.floor(Math.random() * pool.length)]

  // 2. 填充变量
  text = text
    .replace('{habit}', `「${habit.name}」`)
    .replace('{days}', String(streak))
    .replace('{stage}', getStageWord(stageInfo.stage))

  // 3. 追加阶段相关的额外短语
  const extras = [
    `现在已经是${stageInfo.emoji}${getStageWord(stageInfo.stage)}阶段了！`,
    `${getStageWord(stageInfo.stage)}需要的是耐心，你做得很好。`,
    `每一步都在让${getStageWord(stageInfo.stage)}更茁壮。`,
  ]
  text = text.replace('{extra}', extras[Math.floor(Math.random() * extras.length)])

  // 4. 尝试加上习惯特定修饰
  for (const [keyword, templates] of Object.entries(HABIT_NAME_TEMPLATES)) {
    if (habit.name.includes(keyword) && Math.random() > 0.4) {
      const tpl = templates[Math.floor(Math.random() * templates.length)]
      // 用习惯特定文案替换通用文案
      text = tpl.replace('{extra}', extras[Math.floor(Math.random() * extras.length)])
      break
    }
  }

  const emojis: Record<string, string> = {
    first: '🎉', low: '🌿', mid: '✨', high: '🌟', milestone: '🏆',
  }
  return { text, emoji: emojis[poolKey] || '🌿' }
}

/** 创建习惯时的鼓励语 */
export function generateCreationEncouragement(name: string): Encouragement {
  const phrases = [
    `「${name}」已种下！用心浇灌，静待花开。`,
    `一颗新的种子「${name}」已经埋入土壤，未来可期。`,
    `种下「${name}」的第一步已经完成，接下来就看每天的阳光和水分了。`,
  ]
  return { text: phrases[Math.floor(Math.random() * phrases.length)], emoji: '🌳' }
}

// ============================================================
//  5. AI 习惯诊断
// ============================================================

export function generateHabitDiagnosis(habit: Habit): AIHabitDiagnosis {
  const total = calcTotalDays(habit)
  const streak = calcStreak(habit)
  const rate = calcCompletionRate(habit)
  const stageInfo = getStageInfo(total)

  // 状态判断
  let status: string
  let emoji: string
  if (total === 0) {
    status = '种子期，等待第一滴水'
    emoji = '🌰'
  } else if (rate >= 80) {
    status = '生长旺盛，节奏非常好'
    emoji = '🌳'
  } else if (rate >= 50) {
    status = '稳步生长中，继续保持'
    emoji = '🪴'
  } else if (streak >= 3) {
    status = '正在建立连续节奏'
    emoji = '🌱'
  } else {
    status = '还在探索适合自己的节奏'
    emoji = '🌰'
  }

  const highlights: string[] = []
  const concerns: string[] = []
  const suggestions: string[] = []

  // 亮点
  if (total >= 10) highlights.push(`累计 ${total} 次打卡，已经是一棵茁壮的小树了。`)
  else if (total >= 3) highlights.push(`累计 ${total} 次打卡，种子已经发芽了。`)
  else if (total > 0) highlights.push('迈出了第一步，种子已经埋下。')

  if (streak >= 7) highlights.push(`连续 ${streak} 天坚持，初步节奏已经建立起来了。`)
  else if (streak >= 3) highlights.push(`连续 ${streak} 天打卡，小树正在稳定生长。`)
  else if (streak > 0) highlights.push(`连续 ${streak} 天坚持，方向是对的。`)

  if (rate >= 80) highlights.push('完成率非常高，说明这个习惯已经融入你的生活了。')

  // 可能的问题
  if (total > 0 && streak === 0) concerns.push('今天还没有打卡哦，小心连续节奏被打断。')
  if (rate < 40 && total >= 5) concerns.push('完成率偏低，可能是目标定得偏高，可以考虑降低难度。')
  if (total > 0 && streak === 1) concerns.push('昨天恢复了打卡，但连续性还需要巩固。')
  if (rate >= 50 && rate < 70) concerns.push('完成率在及格线附近，偶尔会漏掉几天，没关系，重点是不要中断太久。')

  // 建议
  if (total === 0) {
    suggestions.push('今天就开始第一次打卡吧！种子需要第一滴水才能发芽。')
  } else if (rate < 50) {
    suggestions.push('建议把目标拆得更小一点，比如从 5 分钟版本开始。')
    suggestions.push('选择一个固定的时间和场景来执行，减少决策成本。')
  } else if (streak >= 3 && streak < 7) {
    suggestions.push(`连续 ${streak} 天了，建议接下来不要急着增加难度，先保持每天固定时间完成。`)
    suggestions.push('让它变成生活的一部分，然后再考虑加量。')
  } else if (streak >= 7) {
    suggestions.push('你已经建立了稳定的节奏，可以尝试稍微提高一点点目标。')
    suggestions.push('但切记不要加太多，小树需要稳定的光照而非暴晒。')
  } else {
    suggestions.push('找一个你最容易做到的时间段，把打卡和已有的习惯绑定在一起。')
    suggestions.push('比如"吃完晚饭后立刻执行"，利用惯性减少阻力。')
  }

  if (total > 0) {
    suggestions.push(`当前是${stageInfo.emoji}${stageInfo.label}阶段，距离下一阶段还需要 ${Math.max(0, (() => { const s = stageInfo; const ns = ((): number | null => { const idx = ['seed','sprout','seedling','sapling','tree'].indexOf(s.stage); return idx < 4 ? [0,1,3,6,11][idx+1] : null; })(); return ns !== null ? ns - total : 0; })())} 次打卡。`)
  }

  return { status, highlights, concerns, suggestions, emoji }
}

// ============================================================
//  6. AI 周复盘
// ============================================================

function getWeekStart(): Date {
  const d = new Date()
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // 周一
  const monday = new Date(d.setDate(diff))
  monday.setHours(0, 0, 0, 0)
  return monday
}

function getThisWeekCheckIns(habit: Habit): number {
  const weekStart = getWeekStart()
  return habit.checkInRecords.filter((r) => new Date(r.date) >= weekStart).length
}

export function generateWeeklyReview(habits: Habit[]): AIWeeklyReview {
  if (habits.length === 0) {
    return {
      totalCheckIns: 0,
      summary: '你还没有种下任何习惯的种子。种下一颗种子，就是改变的开始。',
      bestHabit: null,
      worstHabit: null,
      suggestions: ['点击"种下一个新习惯"，开始你的第一棵小树。', '从最简单的目标开始，比如每天喝水 8 杯。'],
      emoji: '🌰',
    }
  }

  let totalCheckIns = 0
  let bestHabit: Habit | null = null
  let worstHabit: Habit | null = null
  let bestCount = -1
  let worstCount = Infinity

  for (const h of habits) {
    const weekCount = getThisWeekCheckIns(h)
    totalCheckIns += weekCount
    if (weekCount > bestCount) { bestCount = weekCount; bestHabit = h }
    if (weekCount < worstCount) { worstCount = weekCount; worstHabit = h }
  }

  const avgRate = habits.length > 0
    ? Math.round(habits.reduce((s, h) => s + calcCompletionRate(h), 0) / habits.length)
    : 0

  // 生成总结文案
  let summary: string
  if (totalCheckIns === 0) {
    summary = `本周还没有任何打卡记录。新的一周是新的开始，今天就可以浇下第一滴水。`
  } else if (totalCheckIns < 5) {
    summary = `本周你一共完成了 ${totalCheckIns} 次打卡，刚刚起步，不要着急，每滴水都算数。`
  } else if (totalCheckIns < 15) {
    summary = `本周你一共完成了 ${totalCheckIns} 次打卡，小树正在稳步生长中。`
  } else {
    summary = `本周你一共完成了 ${totalCheckIns} 次打卡，表现很棒！你的习惯花园越来越茂盛了。`
  }

  if (bestHabit && bestCount > 0) {
    summary += `其中「${bestHabit.name}」表现最好，`
    summary += bestCount >= 5 ? `已经连续打卡 ${bestCount} 天，非常稳定。` : `本周完成了 ${bestCount} 次打卡。`
  }

  const suggestions: string[] = []

  if (worstHabit && worstCount < 2 && worstHabit !== bestHabit) {
    suggestions.push(`下周可以多关注「${worstHabit.name}」，试试把目标调低一点。`)
  }

  if (avgRate < 50) {
    suggestions.push('整体完成率偏低，建议选择 1-2 个核心习惯重点培养，不要同时种太多树。')
  } else if (avgRate < 70) {
    suggestions.push('大部分习惯在稳步推进，继续坚持，注意保持连续性。')
  } else {
    suggestions.push('完成率很不错！可以考虑挑战一个稍高的目标，或者种一棵新的习惯树。')
  }

  if (totalCheckIns >= 10) {
    suggestions.push('保持当前节奏，稳定的坚持比偶尔的爆发更有价值。')
  } else {
    suggestions.push('新的一周，试试把打卡和已有的日常习惯绑定，比如"刷牙后立刻执行"。')
  }

  const emoji = totalCheckIns >= 15 ? '🏆' : totalCheckIns >= 5 ? '🌿' : '🌱'

  return {
    totalCheckIns,
    summary,
    bestHabit: bestHabit && bestCount > 0 ? bestHabit.name : null,
    worstHabit: worstHabit && worstCount < 2 && worstHabit !== bestHabit ? worstHabit.name : null,
    suggestions,
    emoji,
  }
}

// ============================================================
//  7. AI 防放弃提醒
// ============================================================

const TIME_BASED_NUDGES: { hourMin: number; hourMax: number; messages: AINudgeMessage[] }[] = [
  {
    hourMin: 6, hourMax: 10,
    messages: [
      { text: '早上好！今天的小树还没浇水，早起完成习惯会让一整天更轻松。', emoji: '🌅' },
      { text: '清晨是浇水的最好时机，要不要先完成一个小目标？', emoji: '☀️' },
    ],
  },
  {
    hourMin: 10, hourMax: 14,
    messages: [
      { text: '上午快过去了，今天的小树还在等你来浇水呢。', emoji: '🌤️' },
      { text: '不用一次做到完美，先完成一点点，小树也会继续长大。', emoji: '🌱' },
    ],
  },
  {
    hourMin: 14, hourMax: 18,
    messages: [
      { text: '下午啦！如果今天很忙，可以做一个迷你版目标，保持节奏比追求完美更重要。', emoji: '🍵' },
      { text: '今天的小树还没浇水，要不要先完成一个 5 分钟版本？', emoji: '💧' },
    ],
  },
  {
    hourMin: 18, hourMax: 22,
    messages: [
      { text: '晚上好！今天还有时间完成打卡，小树在等你最后的一缕阳光。', emoji: '🌙' },
      { text: '一天快结束了，赶在睡前完成今天的打卡吧，别让小树等太久。', emoji: '✨' },
    ],
  },
  {
    hourMin: 22, hourMax: 24,
    messages: [
      { text: '今天很忙吗？没关系，哪怕只做一点点也比零好。小树需要你。', emoji: '💤' },
      { text: '时间不早了，如果实在来不及，可以在明天早起补上。明天见！', emoji: '🌟' },
    ],
  },
]

const STREAK_NUDGES: AINudgeMessage[] = [
  { text: '连续打卡的节奏不能断！今天完成就是保持连续的关键一天。', emoji: '🔥' },
  { text: '你已经坚持了好几天了，今天要是断了太可惜了，加油！', emoji: '💪' },
]

export function generateNudgeMessage(habit: Habit): AINudgeMessage | null {
  // 已打卡则不需要提醒
  if (isCheckedToday(habit)) return null

  const hour = new Date().getHours()
  const streak = calcStreak(habit)

  // 连续天数高时使用 streak 专用提醒
  if (streak >= 3 && Math.random() > 0.5) {
    return STREAK_NUDGES[Math.floor(Math.random() * STREAK_NUDGES.length)]
  }

  // 按时间段选择提醒
  for (const slot of TIME_BASED_NUDGES) {
    if (hour >= slot.hourMin && hour < slot.hourMax) {
      const msgs = slot.messages
      return msgs[Math.floor(Math.random() * msgs.length)]
    }
  }

  // 默认提醒
  const defaults: AINudgeMessage[] = [
    { text: `今天「${habit.name}」还没打卡哦，小树在等你浇水。`, emoji: '💧' },
    { text: '每一天的坚持都算数，今天也不例外。来吧！', emoji: '🌿' },
  ]
  return defaults[Math.floor(Math.random() * defaults.length)]
}

import type { Encouragement } from '../types'

/** 通用鼓励语库 */
const GENERAL_PHRASES: Encouragement[] = [
  { text: '今天也很棒，小树又长高啦！', emoji: '🌿' },
  { text: '坚持不是突然变强，而是每天多长出一片叶子。', emoji: '🍃' },
  { text: '每一次打卡，都是一次成长。', emoji: '✨' },
  { text: '把枯燥的坚持，变成看得见的小树成长。', emoji: '🌳' },
  { text: '你的小树正在悄悄生长，别停下来！', emoji: '🌱' },
  { text: '小小的习惯，大大的改变。', emoji: '🌟' },
  { text: '种一棵树最好的时间是十年前，其次是现在。', emoji: '🌰' },
  { text: '日拱一卒，功不唐捐。', emoji: '💪' },
]

/** 根据连续天数分级的鼓励语 */
const STREAK_PHRASES: Record<number, Encouragement[]> = {
  1: [
    { text: '第一天打卡成功！好的开始是成功的一半！', emoji: '🎉' },
    { text: '万事开头难，但你已经迈出了第一步！', emoji: '✊' },
  ],
  3: [
    { text: '连续 3 天！习惯正在慢慢形成！', emoji: '🔥' },
    { text: '三天成习，你做得很好！', emoji: '👏' },
  ],
  7: [
    { text: '一周坚持！你的毅力令人佩服！', emoji: '🏆' },
    { text: '7 天了！坚持的习惯正在变成你的超能力！', emoji: '⚡' },
  ],
  14: [
    { text: '两周坚持！小树已经根深叶茂了！', emoji: '🌟' },
    { text: '14 天！科学家说 21 天养成习惯，你快到了！', emoji: '🚀' },
  ],
  21: [
    { text: '21 天！习惯已经养成，你就是自己的英雄！', emoji: '👑' },
    { text: '坚持三周！你的小树已经成为一片风景！', emoji: '🌈' },
  ],
  30: [
    { text: '一个月了！你的小树已经枝繁叶茂！', emoji: '🎊' },
    { text: '30 天坚持！你证明了什么叫持之以恒！', emoji: '💎' },
  ],
}

/** 根据习惯名称的特定鼓励语 */
const HABIT_SPECIFIC: Record<string, Encouragement[]> = {
  阅读: [
    { text: '多读书，小树会开出知识的花！', emoji: '📚' },
    { text: '阅读是最好的浇灌，知识是阳光！', emoji: '📖' },
  ],
  背单词: [
    { text: '每个单词都是一片新叶子！', emoji: '📝' },
    { text: '词汇量的积累就像小树长高，每天都在进步！', emoji: '🔤' },
  ],
  跑步: [
    { text: '跑步让小树的根系更深！', emoji: '🏃' },
    { text: '奔跑的脚步，是给小树最好的养分！', emoji: '👟' },
  ],
  早睡: [
    { text: '早睡早起，小树会更有精神！', emoji: '😴' },
    { text: '好睡眠是最好的土壤！', emoji: '🌙' },
  ],
  喝水: [
    { text: '今天的水分充足，小树喝饱了！', emoji: '💧' },
    { text: '一杯水就是一片叶，小树越来越茂盛了！', emoji: '🥤' },
  ],
  运动: [
    { text: '运动让小树更加茁壮！', emoji: '🏋️' },
    { text: '动起来！你的能量就是小树的阳光！', emoji: '💪' },
  ],
}

/**
 * 生成鼓励语
 * 优先级：连续天数里程碑 > 习惯特定 > 通用
 */
export function getEncouragement(habitName: string, streakDays: number): Encouragement {
  // 1. 检查连续天数里程碑（取最接近的）
  const milestones = Object.keys(STREAK_PHRASES)
    .map(Number)
    .sort((a, b) => b - a)

  for (const m of milestones) {
    if (streakDays >= m) {
      const phrases = STREAK_PHRASES[m]
      return phrases[Math.floor(Math.random() * phrases.length)]
    }
  }

  // 2. 检查习惯特定鼓励语
  for (const [keyword, phrases] of Object.entries(HABIT_SPECIFIC)) {
    if (habitName.includes(keyword)) {
      return phrases[Math.floor(Math.random() * phrases.length)]
    }
  }

  // 3. 通用鼓励语
  return GENERAL_PHRASES[Math.floor(Math.random() * GENERAL_PHRASES.length)]
}

/** 获取习惯创建时的鼓励语 */
export function getCreationEncouragement(habitName: string): Encouragement {
  return {
    text: `"${habitName}" 已种下！用心浇灌，静待花开。`,
    emoji: '🌳',
  }
}

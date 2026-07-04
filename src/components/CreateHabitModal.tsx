import { useState } from 'react'
import type { AIGoalCategory, AIRecommendedHabit } from '../types'
import { generateHabitSuggestions, generateGoalBreakdown, AI_GOAL_CATEGORIES } from '../utils/aiService'

interface Props {
  open: boolean
  onClose: () => void
  onCreate: (name: string, description: string, dailyGoal: string) => void
}

const DIFFICULTY_LABELS: Record<string, { text: string; class: string }> = {
  easy: { text: '简单', class: 'bg-green-100 text-green-700' },
  medium: { text: '中等', class: 'bg-amber-100 text-amber-700' },
  hard: { text: '挑战', class: 'bg-rose-100 text-rose-700' },
}

const TABS = [
  { key: 'quick' as const, label: '快速创建', icon: '✏️' },
  { key: 'ai-suggest' as const, label: 'AI 推荐', icon: '🤖' },
  { key: 'ai-breakdown' as const, label: 'AI 拆解', icon: '🪄' },
]

const EXAMPLE_GOALS = ['提高英语水平', '减肥', '改善作息', '减压', '学习', '健身']

const inputClassName =
  'w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-300 transition-all placeholder:text-gray-400'

export default function CreateHabitModal({ open, onClose, onCreate }: Props) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [dailyGoal, setDailyGoal] = useState('')
  const [activeTab, setActiveTab] = useState<'quick' | 'ai-suggest' | 'ai-breakdown'>('quick')
  const [selectedCategory, setSelectedCategory] = useState<AIGoalCategory | null>(null)
  const [aiSuggestions, setAiSuggestions] = useState<AIRecommendedHabit[]>([])
  const [goalInput, setGoalInput] = useState('')
  const [goalBreakdown, setGoalBreakdown] = useState<AIRecommendedHabit[]>([])
  const [aiThinking, setAiThinking] = useState(false)

  if (!open) return null

  const handleCreate = () => {
    if (!name.trim()) return
    onCreate(name.trim(), description.trim(), dailyGoal.trim() || '每天坚持')
    setName('')
    setDescription('')
    setDailyGoal('')
    setSelectedCategory(null)
    setAiSuggestions([])
    setGoalInput('')
    setGoalBreakdown([])
    setActiveTab('quick')
    onClose()
  }

  const handleRecommendSelect = (rec: AIRecommendedHabit) => {
    setName(rec.name)
    setDescription(rec.reason)
    setDailyGoal(rec.dailyGoal)
  }

  const handleCategorySelect = (cat: AIGoalCategory) => {
    setSelectedCategory(cat)
    setAiThinking(true)
    setAiSuggestions([])
    setTimeout(() => {
      setAiSuggestions(generateHabitSuggestions(cat))
      setAiThinking(false)
    }, 800)
  }

  const handleBreakdown = () => {
    if (!goalInput.trim()) return
    setAiThinking(true)
    setGoalBreakdown([])
    setTimeout(() => {
      setGoalBreakdown(generateGoalBreakdown(goalInput.trim()))
      setAiThinking(false)
    }, 1000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center animate-fade-in">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal panel */}
      <div className="relative bg-white rounded-t-3xl md:rounded-3xl w-full md:max-w-lg max-h-[85vh] overflow-y-auto shadow-xl animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 rounded-t-3xl pt-6 pb-4 px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <h2 className="text-lg font-bold text-gray-800">种下一颗新习惯</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-all"
            >
              ✕
            </button>
          </div>

          {/* Tab bar */}
          <div className="flex gap-2 mt-4">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="px-6 py-5 space-y-4">
          {/* ===== Tab: Quick Create ===== */}
          {activeTab === 'quick' && (
            <div className="space-y-4 animate-fade-in-up">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  习惯名称 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如：每天阅读、早起运动..."
                  className={inputClassName}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  习惯描述
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="简单描述这个习惯的意义..."
                  rows={3}
                  className={`${inputClassName} resize-none`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  每日目标
                </label>
                <input
                  type="text"
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(e.target.value)}
                  placeholder="例如：阅读 20 分钟、跑步 3 公里..."
                  className={inputClassName}
                />
              </div>
            </div>
          )}

          {/* ===== Tab: AI Suggest ===== */}
          {activeTab === 'ai-suggest' && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white text-xs">🤖</span>
                <p className="text-xs text-gray-500">
                  选择你的目标类型，AI 会为你推荐合适的习惯
                </p>
              </div>

              {/* Category buttons */}
              <div className="grid grid-cols-5 gap-2">
                {AI_GOAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => handleCategorySelect(cat.key)}
                    className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all text-center ${
                      selectedCategory === cat.key
                        ? 'bg-green-50 border-2 border-green-300 shadow-sm'
                        : 'bg-gray-50 border border-gray-200 hover:border-green-200'
                    }`}
                  >
                    <span className="text-lg">{cat.emoji}</span>
                    <span
                      className={`text-[10px] leading-tight ${
                        selectedCategory === cat.key
                          ? 'text-green-600 font-medium'
                          : 'text-gray-400'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Thinking state */}
              {aiThinking && (
                <div className="flex items-center justify-center py-6">
                  <div className="flex items-center gap-2 text-sm text-purple-500">
                    <span className="text-xl animate-bounce">🤖</span>
                    <span className="animate-pulse">AI 正在思考...</span>
                  </div>
                </div>
              )}

              {/* Results */}
              {!aiThinking && aiSuggestions.length > 0 && (
                <div className="space-y-3 animate-fade-in-up">
                  {aiSuggestions.map((rec, i) => {
                    const diff = DIFFICULTY_LABELS[rec.difficulty]
                    return (
                      <div
                        key={i}
                        onClick={() => handleRecommendSelect(rec)}
                        className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100 cursor-pointer hover:border-purple-300 transition-all active:scale-[0.99]"
                      >
                        <div className="flex items-start justify-between mb-1.5">
                          <h4 className="text-sm font-medium text-gray-800">{rec.name}</h4>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${diff.class}`}>
                            {diff.text}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">
                          🎯 每日目标：{rec.dailyGoal}
                        </p>
                        <p className="text-xs text-purple-600 leading-relaxed italic">
                          💡 {rec.reason}
                        </p>
                        <p className="text-[10px] text-purple-300 mt-1.5">点击选择</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* ===== Tab: AI Breakdown ===== */}
          {activeTab === 'ai-breakdown' && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white text-xs">🤖</span>
                <p className="text-xs text-gray-500">
                  输入一个大目标，AI 帮你拆解成可执行的小习惯
                </p>
              </div>

              {/* Input row */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  placeholder="例如：提高英语水平、减肥..."
                  className={`${inputClassName} flex-1`}
                  onKeyDown={(e) => e.key === 'Enter' && handleBreakdown()}
                />
                <button
                  onClick={handleBreakdown}
                  disabled={!goalInput.trim() || aiThinking}
                  className="flex items-center gap-1 px-4 py-3 rounded-xl text-xs font-medium bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap transition-all"
                >
                  <span>🪄</span>
                  <span>AI 拆解</span>
                </button>
              </div>

              {/* Quick example chips */}
              <div className="flex flex-wrap gap-1.5">
                {EXAMPLE_GOALS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoalInput(g)}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors border border-amber-100"
                  >
                    {g}
                  </button>
                ))}
              </div>

              {/* Thinking state */}
              {aiThinking && (
                <div className="flex items-center justify-center py-6">
                  <div className="flex items-center gap-2 text-sm text-amber-500">
                    <span className="text-xl animate-bounce">🤖</span>
                    <span className="animate-pulse">AI 正在思考...</span>
                  </div>
                </div>
              )}

              {/* Breakdown results */}
              {!aiThinking && goalBreakdown.length > 0 && (
                <div className="space-y-3 animate-fade-in-up">
                  <p className="text-xs font-medium text-gray-400">
                    「{goalInput}」拆解为以下 3 个小习惯：
                  </p>
                  {goalBreakdown.map((rec, i) => {
                    const diff = DIFFICULTY_LABELS[rec.difficulty]
                    return (
                      <div
                        key={i}
                        onClick={() => handleRecommendSelect(rec)}
                        className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100 cursor-pointer hover:border-amber-300 transition-all active:scale-[0.99]"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </span>
                          <h4 className="text-sm font-medium text-gray-800">{rec.name}</h4>
                          <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full ${diff.class}`}>
                            {diff.text}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-1 ml-7">
                          🎯 每日目标：{rec.dailyGoal}
                        </p>
                        <p className="text-xs text-amber-600 leading-relaxed italic ml-7">
                          💡 {rec.reason}
                        </p>
                        <p className="text-[10px] text-amber-300 mt-1.5 ml-7">点击选择</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Selected habit preview (non-quick tabs) */}
          {activeTab !== 'quick' && name && (
            <div className="bg-green-50 rounded-xl p-3 border border-green-200 animate-fade-in">
              <p className="text-xs font-medium text-green-600 mb-1">已选择的习惯：</p>
              <p className="text-sm font-bold text-gray-800">{name}</p>
              {dailyGoal && (
                <p className="text-xs text-gray-500 mt-0.5">🎯 {dailyGoal}</p>
              )}
            </div>
          )}

          {/* Submit button */}
          <button
            onClick={handleCreate}
            disabled={!name.trim()}
            className={`w-full py-3 rounded-2xl text-sm font-medium transition-all ${
              name.trim()
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm hover:shadow-md active:scale-[0.98]'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            🌳 种下这颗种子
          </button>
        </div>
      </div>
    </div>
  )
}

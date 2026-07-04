import type { Habit } from '../types'
import Header from './Header'
import HabitCard from './HabitCard'
import AIWeeklyReview from './AIWeeklyReview'
import { calcTotalDays } from '../utils/treeStages'

interface Props {
  habits: Habit[]
  onCheckIn: (id: string) => void
  onCardClick: (id: string) => void
  onDelete: (id: string) => void
  onCreateClick: () => void
}

export default function Dashboard({ habits, onCheckIn, onCardClick, onDelete, onCreateClick }: Props) {
  const totalCheckIns = habits.reduce((sum, h) => sum + calcTotalDays(h), 0)

  return (
    <div>
      <Header />

      {/* 产品说明区 */}
      <div className="max-w-2xl mx-auto px-4 mb-6">
        <div className="bg-gradient-to-r from-green-50 via-emerald-50/50 to-teal-50/30 rounded-2xl p-5 border border-green-100/50">
          <p className="text-sm text-green-700 leading-relaxed text-center">
            🌱 每一次打卡，都是一次成长。<br />
            把枯燥的坚持，变成看得见的小树成长。<br />
            <span className="text-xs text-green-500 mt-1 inline-block">
              适合学习、运动、早睡、阅读等长期习惯养成
            </span>
          </p>
        </div>
      </div>

      {/* AI 本周复盘 */}
      <AIWeeklyReview habits={habits} />

      {/* 总览统计 */}
      {habits.length > 0 && (
        <div className="max-w-2xl mx-auto px-4 mb-6">
          <div className="flex items-center justify-center gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-green-600">{habits.length}</p>
              <p className="text-xs text-gray-400">在培养习惯</p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div>
              <p className="text-2xl font-bold text-emerald-600">{totalCheckIns}</p>
              <p className="text-xs text-gray-400">总打卡次数</p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div>
              <p className="text-2xl font-bold text-amber-500">
                {habits.filter((h) => h.checkInRecords.some((r) => r.date === new Date().toISOString().split('T')[0])).length}
              </p>
              <p className="text-xs text-gray-400">今日已完成</p>
            </div>
          </div>
        </div>
      )}

      {/* 习惯卡片列表 */}
      <div className="max-w-2xl mx-auto px-4">
        {habits.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🌱</span>
            <p className="text-gray-400 text-sm mb-6">还没有习惯，快来种下第一颗种子吧！</p>
            <button
              onClick={onCreateClick}
              className="btn-check px-6 py-2.5 rounded-xl text-sm font-medium
                         bg-gradient-to-r from-green-500 to-emerald-500 text-white
                         shadow-sm shadow-green-200 hover:shadow-md hover:shadow-green-300"
            >
              🌳 创建第一个习惯
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {habits.map((habit, index) => (
                <div
                  key={habit.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <HabitCard
                    habit={habit}
                    onCheckIn={onCheckIn}
                    onClick={onCardClick}
                    onDelete={onDelete}
                  />
                </div>
              ))}
            </div>

            <div className="text-center pb-8">
              <button
                onClick={onCreateClick}
                className="btn-check inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium
                           bg-white border-2 border-dashed border-green-300 text-green-600
                           hover:bg-green-50 hover:border-green-400 transition-all"
              >
                <span className="text-lg">+</span>
                <span>种下一个新习惯</span>
              </button>
            </div>
          </>
        )}
      </div>

      <footer className="text-center py-8 px-4">
        <p className="text-xs text-gray-300">
          🌿 习惯小树 — 让每一个好习惯，都长成一棵树 · AI 陪伴你养成好习惯
        </p>
      </footer>
    </div>
  )
}

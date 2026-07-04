/** 应用头部组件 */
export default function Header() {
  return (
    <header className="text-center pt-8 pb-6 px-4 animate-fade-in-up">
      {/* Logo 区域 */}
      <div className="flex items-center justify-center gap-3 mb-3">
        <span className="text-5xl animate-float">🌳</span>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent">
          习惯小树
        </h1>
      </div>

      {/* Slogan */}
      <p className="text-lg md:text-xl text-gray-500 font-light tracking-wide">
        让每一个好习惯，都长成一棵树
      </p>

      {/* 分隔装饰 */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="text-xs text-amber-400">✦</span>
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-green-300 to-transparent" />
        <span className="text-xs text-green-400">🌿</span>
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
        <span className="text-xs text-amber-400">✦</span>
      </div>
    </header>
  )
}

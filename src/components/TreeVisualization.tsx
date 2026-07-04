import type { TreeStage } from '../types'

interface Props {
  stage: TreeStage
  size?: 'sm' | 'md' | 'lg'
}

const STAGE_STYLES: Record<TreeStage, { emoji: string; bg: string; ring: string; sizeClass: string }> = {
  seed: { emoji: '🌰', bg: 'bg-amber-50', ring: 'ring-amber-200', sizeClass: '' },
  sprout: { emoji: '🌱', bg: 'bg-lime-50', ring: 'ring-lime-200', sizeClass: '' },
  seedling: { emoji: '🪴', bg: 'bg-green-50', ring: 'ring-green-200', sizeClass: '' },
  sapling: { emoji: '🌳', bg: 'bg-emerald-50', ring: 'ring-emerald-200', sizeClass: '' },
  tree: { emoji: '🌲', bg: 'bg-teal-50', ring: 'ring-teal-200', sizeClass: '' },
}

const SIZE_MAP = {
  sm: 'text-3xl w-12 h-12',
  md: 'text-5xl w-20 h-20',
  lg: 'text-7xl w-28 h-28',
}

/** 小树可视化组件 */
export default function TreeVisualization({ stage, size = 'md' }: Props) {
  const style = STAGE_STYLES[stage]
  const animClass = stage === 'seed' ? 'animate-sprout' : 'animate-float'

  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className={`${SIZE_MAP[size]} ${style.bg} ring-2 ${style.ring} rounded-full flex items-center justify-center shadow-sm ${animClass}`}
      >
        <span className={size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-4xl' : 'text-6xl'}>
          {style.emoji}
        </span>
      </div>
      {stage !== 'seed' && (
        <div className="absolute -top-1 -right-1">
          <span className="text-xs animate-sparkle">✨</span>
        </div>
      )}
      {(stage === 'sapling' || stage === 'tree') && (
        <>
          <div className="absolute -top-2 -left-2">
            <span className="text-xs animate-sparkle" style={{ animationDelay: '0.5s' }}>🌟</span>
          </div>
          <div className="absolute -bottom-1 -right-2">
            <span className="text-xs animate-sparkle" style={{ animationDelay: '1s' }}>💫</span>
          </div>
        </>
      )}
    </div>
  )
}

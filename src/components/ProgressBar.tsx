interface Props {
  value: number
  max?: number
  label?: string
  color?: string
}

export default function ProgressBar({ value, max = 100, label, color = 'bg-green-400' }: Props) {
  const percent = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className="w-full">
      {(label !== undefined) && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-gray-500">{label}</span>
          <span className="text-xs font-medium text-gray-700">{percent}%</span>
        </div>
      )}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

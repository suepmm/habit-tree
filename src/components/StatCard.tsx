interface Props {
  icon: string
  label: string
  value: string | number
  color?: string
}

export default function StatCard({ icon, label, value, color = 'text-green-600' }: Props) {
  return (
    <div className="flex items-center gap-2 bg-white/60 rounded-lg px-3 py-2">
      <span className="text-lg">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 leading-tight">{label}</p>
        <p className={`text-sm font-bold ${color} leading-tight`}>{value}</p>
      </div>
    </div>
  )
}

import type { SpecItem } from '../../../shared/catalog'

type Props = Extract<SpecItem, { type: 'StatCard' }>

export default function StatCard({ title }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-medium text-slate-900">0</p>
    </div>
  )
}
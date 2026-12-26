import type { SpecItem } from 'D:/ANCHAL/Desktop/resume folder/promptboard/shared/catalog'
import StatCard from 'D:/ANCHAL/Desktop/resume folder/promptboard/src/components/catalog/StatCard'
import Heading from 'D:/ANCHAL/Desktop/resume folder/promptboard/src/components/catalog/Heading'

type Props = { items: SpecItem[] }

export default function Renderer({ items }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item, i) => {
        switch (item.type) {
          case 'StatCard':
            return <StatCard key={i} {...item} />
          case 'Heading':
            return <Heading key={i} {...item} />
          case 'LineChart':
          case 'BarChart':
          case 'DataTable':
            return (
              <div key={i} className="rounded-xl border border-slate-200 p-4 text-sm text-slate-500">
                {item.title} (chart coming in Phase 3)
              </div>
            )
          default: {
            const unreachable: never = item
            return unreachable
          }
        }
      })}
    </div>
  )
}
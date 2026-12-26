import type { SpecItem } from '../../../shared/catalog'

type Props = Extract<SpecItem, { type: 'Heading' }>

export default function Heading({ text }: Props) {
  return (
    <h2 className="col-span-full text-xl font-medium text-slate-900">{text}</h2>
  )
}
import { useState } from 'react'
import { Spec } from '../shared/catalog'
import type { SpecItem } from '../shared/catalog'
import Renderer from './components/catalog/Renderer'

const example = `{
  "items": [
    { "type": "Heading", "text": "Signups dashboard" },
    { "type": "StatCard", "title": "Total signups", "query": { "agg": "count" } }
  ]
}`

export default function App() {
  const [text, setText] = useState(example)
  const [items, setItems] = useState<SpecItem[]>(
  () => Spec.parse(JSON.parse(example)).items
)
  const [error, setError] = useState<string | null>(null)

  function handleChange(value: string) {
    setText(value)
    try {
      const parsed = JSON.parse(value)
      const result = Spec.safeParse(parsed)
      if (!result.success) {
        const issue = result.error.issues[0]
        setError(`${issue.path.join('.')}: ${issue.message}`)
        setItems([])
        return
      }
      setError(null)
      setItems(result.data.items)
    } catch {
      setError('This is not valid JSON yet.')
      setItems([])
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl space-y-4">
        <textarea
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-sm"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Renderer items={items} />
      </div>
    </main>
  )
}
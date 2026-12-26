import { describe, it, expect } from 'vitest'
import { Spec } from '../shared/catalog'

describe('catalog spec', () => {
  it('a valid spec passes', () => {
    const result = Spec.safeParse({
      items: [
        { type: 'Heading', text: 'Signups dashboard' },
        { type: 'StatCard', title: 'Total signups', query: { agg: 'count' } },
      ],
    })
    expect(result.success).toBe(true)
  })

  it('an unknown type such as PieChart fails', () => {
    const result = Spec.safeParse({
      items: [{ type: 'PieChart', title: 'Signups', query: { agg: 'count' } }],
    })
    expect(result.success).toBe(false)
  })

  it('a title longer than 60 characters fails', () => {
    const result = Spec.safeParse({
      items: [
        { type: 'StatCard', title: 'a'.repeat(61), query: { agg: 'count' } },
      ],
    })
    expect(result.success).toBe(false)
  })
})
import { z } from 'zod'

const Query = z.object({
    agg: z.enum(['count', 'sum', 'avg']),
    field: z.string().optional(),
    groupBy: z.string().optional(),
    bucket: z.enum(['week','month']).optional(),
})

export const StatCard = z.object({
  type: z.literal('StatCard'),
  title: z.string().min(1).max(60),
  query: Query,
})

export const LineChart = z.object({
  type: z.literal('LineChart'),
  title: z.string().min(1).max(60),
  query: Query,
})

export const BarChart = z.object({
  type: z.literal('BarChart'),
  title: z.string().min(1).max(60),
  query: Query,
})

export const DataTable = z.object({
  type: z.literal('DataTable'),
  title: z.string().min(1).max(60),
  query: Query,
})

export const Heading = z.object({
  type: z.literal('Heading'),
  text: z.string().min(1).max(80),
})

export const SpecItem = z.discriminatedUnion('type', [
  StatCard,
  LineChart,
  BarChart,
  DataTable,
  Heading,
])

export const Spec = z.object({
  items: z.array(SpecItem).min(1).max(12),
})

export type SpecItem = z.infer<typeof SpecItem>
export type Spec = z.infer<typeof Spec>
import { writeFileSync } from 'node:fs'

const countries = ['India', 'USA', 'UK', 'Germany', 'Brazil', 'Canada', 'Japan']
const plans = ['Free', 'Pro', 'Team']
const sources = ['Search', 'Social', 'Referral', 'Direct']

const start = new Date('2026-01-01').getTime()
const days = 365
const rows = []

for (let i = 0; i < 5000; i++) {
  const date = new Date(start + Math.floor(Math.random() * days) * 86400000)
  rows.push({
    id: i + 1,
    signupDate: date.toISOString().slice(0, 10),
    country: countries[Math.floor(Math.random() * countries.length)],
    plan: plans[Math.floor(Math.random() * plans.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
  })
}

writeFileSync('data/signups.json', JSON.stringify(rows, null, 2))
console.log(`Wrote ${rows.length} rows to data/signups.json`)
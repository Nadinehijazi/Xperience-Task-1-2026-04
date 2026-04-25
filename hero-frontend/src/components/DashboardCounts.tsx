import type { DashboardCountsResponse } from '../types'

type DashboardCountsProps = {
  counts: DashboardCountsResponse
}

export function DashboardCounts({ counts }: DashboardCountsProps) {
  const items = [
    ['No Response', counts.noResponse],
    ['Yes', counts.yes],
    ['No', counts.no],
    ['Maybe', counts.maybe],
    ['Confirmed', counts.confirmed],
    ['Waitlisted', counts.waitlisted],
  ] as const

  return (
    <section className="panel">
      <h2>Counts</h2>
      <div className="counts-grid">
        {items.map(([label, value]) => (
          <div key={label} className="count-card">
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

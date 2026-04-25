import type { EventResponse } from '../types'

type EventSummaryCardProps = {
  event: EventResponse
  actionLoading: boolean
  onClose: () => Promise<void> | void
  onCancel: () => Promise<void> | void
}

export function EventSummaryCard({
  event,
  actionLoading,
  onClose,
  onCancel,
}: EventSummaryCardProps) {
  return (
    <section className="panel">
      <h2>Event Summary</h2>
      <div className="summary-grid">
        <div className="summary-item">
          <strong>Title</strong>
          <span>{event.title}</span>
        </div>
        <div className="summary-item">
          <strong>Description</strong>
          <span>{event.description}</span>
        </div>
        <div className="summary-item">
          <strong>Start</strong>
          <span>{new Date(event.startDateTime).toLocaleString()}</span>
        </div>
        <div className="summary-item">
          <strong>Location</strong>
          <span>{event.location}</span>
        </div>
        <div className="summary-item">
          <strong>Max Capacity</strong>
          <span>{event.maxCapacity ?? 'No limit'}</span>
        </div>
        <div className="summary-item">
          <strong>Host Identifier</strong>
          <span>{event.hostIdentifier}</span>
        </div>
        <div className="summary-item">
          <strong>Event Status</strong>
          <span>{event.eventStatus}</span>
        </div>
        <div className="summary-item">
          <strong>Response Status</strong>
          <span>{event.responseStatus}</span>
        </div>
      </div>

      <div className="action-row" style={{ marginTop: '16px' }}>
        <button className="button-secondary" type="button" onClick={() => void onClose()} disabled={actionLoading}>
          {actionLoading ? 'Working...' : 'Close Responses'}
        </button>
        <button className="button-danger" type="button" onClick={() => void onCancel()} disabled={actionLoading}>
          {actionLoading ? 'Working...' : 'Cancel Event'}
        </button>
      </div>
    </section>
  )
}

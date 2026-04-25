import { useEffect, useState, type FormEvent } from 'react'
import type { InvitationRsvpResponse, RsvpStatus } from '../types'

type SelectableRsvpStatus = Exclude<RsvpStatus, 'NO_RESPONSE'>

type RsvpFormProps = {
  submitting: boolean
  currentResponse: InvitationRsvpResponse | null
  blockedMessage: string | null
  onSubmit: (status: SelectableRsvpStatus) => Promise<void> | void
}

export function RsvpForm({
  submitting,
  currentResponse,
  blockedMessage,
  onSubmit,
}: RsvpFormProps) {
  const [selectedStatus, setSelectedStatus] = useState<SelectableRsvpStatus>('YES')

  useEffect(() => {
    if (currentResponse?.rsvpStatus && currentResponse.rsvpStatus !== 'NO_RESPONSE') {
      setSelectedStatus(currentResponse.rsvpStatus)
    }
  }, [currentResponse])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit(selectedStatus)
  }

  return (
    <section className="panel">
      <h2>RSVP</h2>
      {blockedMessage && <div className="feedback-error">{blockedMessage}</div>}

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="field-label" htmlFor="rsvpStatus">
            Select your response
          </label>
          <select
            id="rsvpStatus"
            className="field-select"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value as SelectableRsvpStatus)}
            disabled={submitting || Boolean(blockedMessage)}
          >
            <option value="YES">Yes</option>
            <option value="NO">No</option>
            <option value="MAYBE">Maybe</option>
          </select>
        </div>

        <div className="action-row">
          <button className="button-primary" type="submit" disabled={submitting || Boolean(blockedMessage)}>
            {submitting ? 'Submitting...' : 'Submit RSVP'}
          </button>
        </div>
      </form>
    </section>
  )
}

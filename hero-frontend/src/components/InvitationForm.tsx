import { useState, type FormEvent } from 'react'

type InvitationFormProps = {
  eventId: number
  defaultHostIdentifier: string
  loading: boolean
  onSubmit: (request: { hostIdentifier: string; inviteeEmails: string[] }) => Promise<void> | void
}

function parseEmails(rawValue: string) {
  return rawValue
    .split(/[\n,;]/)
    .map((value) => value.trim())
    .filter(Boolean)
}

export function InvitationForm({
  eventId,
  defaultHostIdentifier,
  loading,
  onSubmit,
}: InvitationFormProps) {
  const [hostIdentifier, setHostIdentifier] = useState(defaultHostIdentifier)
  const [emailsInput, setEmailsInput] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    await onSubmit({
      hostIdentifier,
      inviteeEmails: parseEmails(emailsInput),
    })

    setEmailsInput('')
  }

  return (
    <section className="panel">
      <h2>Invite Users</h2>
      <p className="subtle-text">Event ID: {eventId}</p>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="field-label" htmlFor="invite-hostIdentifier">
            Host Identifier
          </label>
          <input
            id="invite-hostIdentifier"
            className="field-input"
            value={hostIdentifier}
            onChange={(event) => setHostIdentifier(event.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="inviteeEmails">
            Invitee Emails
          </label>
          <textarea
            id="inviteeEmails"
            className="field-textarea"
            value={emailsInput}
            onChange={(event) => setEmailsInput(event.target.value)}
            placeholder="one@example.com&#10;two@example.com"
            required
          />
        </div>

        <div className="action-row">
          <button className="button-primary" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Create Invitations'}
          </button>
        </div>
      </form>
    </section>
  )
}

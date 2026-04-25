import { useState } from 'react'
import { submitRsvp } from '../api/eventRsvpApi'
import { RsvpForm } from '../components/RsvpForm'
import type { InvitationRsvpResponse } from '../types'

type InvitationRsvpPageProps = {
  inviteToken: string
}

export function InvitationRsvpPage({ inviteToken }: InvitationRsvpPageProps) {
  const [response, setResponse] = useState<InvitationRsvpResponse | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null)

  const handleSubmit = async (rsvpStatus: 'YES' | 'NO' | 'MAYBE') => {
    setSubmitting(true)
    setErrorMessage(null)
    setBlockedMessage(null)

    try {
      const nextResponse = await submitRsvp(inviteToken, { rsvpStatus })
      setResponse(nextResponse)
    } catch (error) {
      const message = getErrorMessage(error)

      if (isBlockedMessage(message)) {
        setBlockedMessage(message)
      } else {
        setErrorMessage(message)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <h1>Event RSVP</h1>
        <p>Respond to your invitation using the token link.</p>
        <a className="button-link" href="/">
          Back to event page
        </a>
      </header>

      {errorMessage && <div className="feedback-error">{errorMessage}</div>}

      <div className="page-grid">
        <section className="panel">
          <h2>Invitation Token</h2>
          <p className="subtle-text">{inviteToken}</p>
          {!response && !blockedMessage && (
            <p className="subtle-text">
              Submit your RSVP to see your current RSVP and attendance result.
            </p>
          )}
        </section>

        <RsvpForm
          submitting={submitting}
          currentResponse={response}
          blockedMessage={blockedMessage}
          onSubmit={handleSubmit}
        />

        {response && (
          <>
            <section className="panel">
              <h2>Event</h2>
              <div className="summary-grid">
                <div className="summary-item">
                  <strong>Title</strong>
                  <span>{response.title}</span>
                </div>
                <div className="summary-item">
                  <strong>Description</strong>
                  <span>{response.description}</span>
                </div>
                <div className="summary-item">
                  <strong>Start</strong>
                  <span>{new Date(response.startDateTime).toLocaleString()}</span>
                </div>
                <div className="summary-item">
                  <strong>Location</strong>
                  <span>{response.location}</span>
                </div>
              </div>
            </section>

            <section className="panel">
              <h2>Your Current Status</h2>
              <div className="status-row">
                <div>
                  <strong>Email:</strong> {response.inviteeEmail}
                </div>
                <div>
                  <strong>RSVP:</strong> {response.rsvpStatus}
                </div>
                <div>
                  <strong>Attendance:</strong> {response.attendanceStatus}
                </div>
                <div>
                  <strong>Waitlisted At:</strong>{' '}
                  {response.waitlistedAt ? new Date(response.waitlistedAt).toLocaleString() : '-'}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  )
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

function isBlockedMessage(message: string) {
  return (
    message.includes('event is canceled') ||
    message.includes('responses are closed') ||
    message.includes('event has started')
  )
}

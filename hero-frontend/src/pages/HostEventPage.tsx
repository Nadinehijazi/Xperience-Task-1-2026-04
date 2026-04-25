import { useEffect, useState } from 'react'
import {
  cancelEvent,
  closeEvent,
  createEvent,
  createInvitations,
  getEventDashboard,
} from '../api/eventRsvpApi'
import { DashboardCounts } from '../components/DashboardCounts'
import { EventForm } from '../components/EventForm'
import { EventSummaryCard } from '../components/EventSummaryCard'
import { InvitationForm } from '../components/InvitationForm'
import { InvitationList } from '../components/InvitationList'
import type {
  CreateEventRequest,
  CreateInvitationsRequest,
  CreateInvitationsResponse,
  EventDashboardResponse,
  EventResponse,
} from '../types'

const STORAGE_KEY = 'hero-current-event'

function loadStoredEvent(): EventResponse | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as EventResponse) : null
  } catch {
    return null
  }
}

function saveStoredEvent(event: EventResponse | null) {
  if (typeof window === 'undefined') {
    return
  }

  if (event) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(event))
  } else {
    window.localStorage.removeItem(STORAGE_KEY)
  }
}

export function HostEventPage() {
  const [event, setEvent] = useState<EventResponse | null>(null)
  const [dashboard, setDashboard] = useState<EventDashboardResponse | null>(null)
  const [createdInvitations, setCreatedInvitations] = useState<CreateInvitationsResponse | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [createLoading, setCreateLoading] = useState(false)
  const [inviteLoading, setInviteLoading] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [dashboardLoading, setDashboardLoading] = useState(false)
  const [hasLoadedStoredEvent, setHasLoadedStoredEvent] = useState(false)

  useEffect(() => {
    const storedEvent = loadStoredEvent()

    if (storedEvent) {
      setEvent(storedEvent)
    }

    setHasLoadedStoredEvent(true)
  }, [])

  useEffect(() => {
    if (!hasLoadedStoredEvent || !event || dashboard) {
      return
    }

    refreshDashboard(event)
  }, [hasLoadedStoredEvent, event, dashboard])

  useEffect(() => {
    saveStoredEvent(event)
  }, [event])

  const refreshDashboard = async (targetEvent: EventResponse) => {
    setDashboardLoading(true)
    try {
      const nextDashboard = await getEventDashboard(targetEvent.id, targetEvent.hostIdentifier)
      setDashboard(nextDashboard)
    } finally {
      setDashboardLoading(false)
    }
  }

  const handleCreateEvent = async (request: CreateEventRequest) => {
    setCreateLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const createdEvent = await createEvent(request)
      setEvent(createdEvent)
      setCreatedInvitations(null)
      await refreshDashboard(createdEvent)
      setSuccessMessage('Event created.')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setCreateLoading(false)
    }
  }

  const handleCreateInvitations = async (request: CreateInvitationsRequest) => {
    if (!event) {
      return
    }

    setInviteLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const response = await createInvitations(event.id, request)
      setCreatedInvitations(response)
      await refreshDashboard(event)
      setSuccessMessage('Invitations created.')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setInviteLoading(false)
    }
  }

  const handleCloseEvent = async () => {
    if (!event) {
      return
    }

    setActionLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const updatedEvent = await closeEvent(event.id, { hostIdentifier: event.hostIdentifier })
      setEvent(updatedEvent)
      await refreshDashboard(updatedEvent)
      setSuccessMessage('Responses closed.')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancelEvent = async () => {
    if (!event) {
      return
    }

    setActionLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const updatedEvent = await cancelEvent(event.id, { hostIdentifier: event.hostIdentifier })
      setEvent(updatedEvent)
      await refreshDashboard(updatedEvent)
      setSuccessMessage('Event canceled.')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setActionLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <h1>Event RSVP Manager</h1>
        <p>Create an event, invite users, and view attendance status.</p>
      </header>

      {errorMessage && <div className="feedback-error">{errorMessage}</div>}
      {successMessage && <div className="feedback-success">{successMessage}</div>}

      <div className="page-grid">
        <EventForm loading={createLoading} onSubmit={handleCreateEvent} />

        {event && (
          <>
            <EventSummaryCard
              event={event}
              actionLoading={actionLoading}
              onClose={handleCloseEvent}
              onCancel={handleCancelEvent}
            />

            <InvitationForm
              eventId={event.id}
              defaultHostIdentifier={event.hostIdentifier}
              loading={inviteLoading}
              onSubmit={handleCreateInvitations}
            />

            {createdInvitations && createdInvitations.invitations.length > 0 && (
              <section className="panel">
                <h2>Latest Invitation Links</h2>
                <ul className="link-list">
                  {createdInvitations.invitations.map((invitation) => {
                    const inviteUrl = `${window.location.origin}/invitations/${invitation.inviteToken}`
                    return (
                      <li key={invitation.id} className="link-item">
                        <strong>{invitation.inviteeEmail}</strong>
                        <div>
                          <a href={inviteUrl}>{inviteUrl}</a>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}

            {dashboardLoading && <div className="feedback-note">Refreshing dashboard...</div>}

            {dashboard && (
              <>
                <DashboardCounts counts={dashboard.counts} />
                <InvitationList invitations={dashboard.invitations} />
              </>
            )}
          </>
        )}
      </div>
    </main>
  )
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

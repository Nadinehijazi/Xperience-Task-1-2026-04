import type {
  CreateEventRequest,
  CreateInvitationsRequest,
  CreateInvitationsResponse,
  EventDashboardResponse,
  EventResponse,
  HostActionRequest,
  InvitationRsvpResponse,
  SubmitRsvpRequest,
} from '../types'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8280'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })

  const text = await response.text()
  const data = text ? safeParseJson(text) : null

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, text, response.status))
  }

  return data as T
}

function safeParseJson(value: string): unknown {
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

function extractErrorMessage(body: unknown, text: string, status: number): string {
  if (body && typeof body === 'object') {
    const objectBody = body as Record<string, unknown>

    if (typeof objectBody.message === 'string' && objectBody.message.trim()) {
      return objectBody.message
    }

    if (typeof objectBody.error === 'string' && objectBody.error.trim()) {
      return objectBody.error
    }
  }

  if (text.trim()) {
    return text
  }

  return `Request failed with status ${status}`
}

export function createEvent(requestBody: CreateEventRequest) {
  return request<EventResponse>('/api/events', {
    method: 'POST',
    body: JSON.stringify(requestBody),
  })
}

export function createInvitations(eventId: number, requestBody: CreateInvitationsRequest) {
  return request<CreateInvitationsResponse>(`/api/events/${eventId}/invitations`, {
    method: 'POST',
    body: JSON.stringify(requestBody),
  })
}

export function getEventDashboard(eventId: number, hostIdentifier: string) {
  const params = new URLSearchParams({ hostIdentifier })
  return request<EventDashboardResponse>(`/api/events/${eventId}/dashboard?${params.toString()}`)
}

export function closeEvent(eventId: number, requestBody: HostActionRequest) {
  return request<EventResponse>(`/api/events/${eventId}/close`, {
    method: 'POST',
    body: JSON.stringify(requestBody),
  })
}

export function cancelEvent(eventId: number, requestBody: HostActionRequest) {
  return request<EventResponse>(`/api/events/${eventId}/cancel`, {
    method: 'POST',
    body: JSON.stringify(requestBody),
  })
}

export function submitRsvp(inviteToken: string, requestBody: SubmitRsvpRequest) {
  return request<InvitationRsvpResponse>(`/api/invitations/${encodeURIComponent(inviteToken)}/rsvp`, {
    method: 'POST',
    body: JSON.stringify(requestBody),
  })
}

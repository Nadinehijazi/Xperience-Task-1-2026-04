export type EventStatus = 'ACTIVE' | 'CANCELED'
export type ResponseStatus = 'OPEN' | 'CLOSED'
export type RsvpStatus = 'NO_RESPONSE' | 'YES' | 'NO' | 'MAYBE'
export type AttendanceStatus = 'NOT_APPLICABLE' | 'CONFIRMED' | 'WAITLISTED'

export type CreateEventRequest = {
  title: string
  description: string
  startDateTime: string
  location: string
  maxCapacity?: number
  hostIdentifier: string
}

export type CreateInvitationsRequest = {
  hostIdentifier: string
  inviteeEmails: string[]
}

export type HostActionRequest = {
  hostIdentifier: string
}

export type SubmitRsvpRequest = {
  rsvpStatus: Exclude<RsvpStatus, 'NO_RESPONSE'>
}

export type EventResponse = {
  id: number
  title: string
  description: string
  startDateTime: string
  location: string
  maxCapacity: number | null
  hostIdentifier: string
  eventStatus: EventStatus
  responseStatus: ResponseStatus
  createdAt: string
  updatedAt: string
}

export type InvitationResponse = {
  id: number
  eventId: number
  inviteeEmail: string
  inviteToken: string
  rsvpStatus: RsvpStatus
  attendanceStatus: AttendanceStatus
  waitlistedAt: string | null
  createdAt: string
  updatedAt: string
}

export type CreateInvitationsResponse = {
  eventId: number
  invitations: InvitationResponse[]
}

export type DashboardCountsResponse = {
  noResponse: number
  yes: number
  no: number
  maybe: number
  confirmed: number
  waitlisted: number
}

export type DashboardInvitationResponse = {
  id: number
  inviteeEmail: string
  rsvpStatus: RsvpStatus
  attendanceStatus: AttendanceStatus
  waitlistedAt: string | null
}

export type EventDashboardResponse = {
  event: EventResponse
  counts: DashboardCountsResponse
  invitations: DashboardInvitationResponse[]
}

export type InvitationRsvpResponse = {
  eventId: number
  inviteeEmail: string
  rsvpStatus: RsvpStatus
  attendanceStatus: AttendanceStatus
  waitlistedAt: string | null
  title: string
  description: string
  startDateTime: string
  location: string
}

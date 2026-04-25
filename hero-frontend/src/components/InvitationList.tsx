import type { DashboardInvitationResponse } from '../types'

type InvitationListProps = {
  invitations: DashboardInvitationResponse[]
}

export function InvitationList({ invitations }: InvitationListProps) {
  return (
    <section className="panel">
      <h2>Invitation List</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>RSVP</th>
              <th>Attendance</th>
              <th>Waitlisted At</th>
            </tr>
          </thead>
          <tbody>
            {invitations.length === 0 ? (
              <tr>
                <td colSpan={4} className="subtle-text">
                  No invitations yet.
                </td>
              </tr>
            ) : (
              invitations.map((invitation) => (
                <tr key={invitation.id}>
                  <td>{invitation.inviteeEmail}</td>
                  <td>{invitation.rsvpStatus}</td>
                  <td>{invitation.attendanceStatus}</td>
                  <td>{invitation.waitlistedAt ? new Date(invitation.waitlistedAt).toLocaleString() : '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

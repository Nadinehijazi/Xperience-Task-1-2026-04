## Step 03 - Problem Statement

Hosts need to know who is likely to attend an event, especially when space is limited, and invitees need a clear way to communicate changing attendance intentions before the event begins. The business need is to reduce manual coordination, avoid confusion about attendance, and keep limited spots allocated fairly as plans change.

1. A host can understand expected attendance for an event at any time.
2. Invitees can clearly indicate and update whether they plan to attend before the event starts.
3. Attendance limits are enforced when an event has limited capacity.
4. Open spots are reassigned in a consistent way when confirmed attendees drop out.
5. Hosts can stop participation when an event is canceled or no longer accepting responses.
6. Final attendance status becomes fixed once the event has started.

## Step 04 - Goals and Non-Goals

### Goals
- The host can understand current expected attendance for an event at any time before it starts.
- Invitees can indicate their attendance intention (Yes, No, or Maybe) for an event.
- Invitees can update their attendance intention at any time before the event starts.
- For events with a defined attendance limit, confirmed attendance never exceeds that limit.
- When a confirmed attendee withdraws before the event starts, an available spot is reassigned in a consistent manner.
- The host can stop further participation in an event before it starts.
- Once the event has started, attendance responses are fixed and do not change.

### Non-Goals
- Defining how events are promoted, discovered, or browsed outside the invited audience is out of scope.
- Supporting attendance responses beyond Yes, No, and Maybe is out of scope.
- Managing event activities, agendas, tickets, payments, or check-in is out of scope.
- Supporting attendance changes after the event start time is out of scope.
- Guaranteeing that every invited person will respond is out of scope.
- Defining host decisions or workflows beyond viewing attendance and stopping participation is out of scope.
- Handling broader contact management or mailing-list management outside a single event's invitees is out of scope.

## Step 05 - Context and Constraints

### Technical Constraints
- Each invited person receives a unique RSVP link tied to a specific event invitation.
- RSVP changes are allowed only until the event start time; after that point, response state cannot change.
- Capacity rules apply only when an event has a defined max-capacity; if no max-capacity is set, the capacity constraint does not apply.
- When max-capacity is reached, additional Yes responses cannot become confirmed attendance and must be treated differently from confirmed attendees.
- If a confirmed attendee changes from Yes to No before the event starts, the newly available confirmed spot must be reassigned automatically from the waitlist.
- The design must distinguish current attendance states clearly enough to support counts and attendee listing for the host.

### Product Constraints
- The feature covers a single event lifecycle from creation through RSVP lock at event start.
- The event creator is the host for that event.
- Host and invitee are distinct roles with different actions: the host manages the event and invitations, while invitees respond to invitations.
- Invitee response options are limited to Yes, No, and Maybe.
- Invitees may revise their RSVP before the event starts.
- The host may cancel the event or close it to further responses at any time before the RSVP lock.
- Attendance management is limited to invited participants rather than open public participation.

### Operational Constraints
- Invitations depend on email as the outbound invitation channel.
- Invitee participation depends on receiving and using the unique link sent in the invitation flow.
- Attendance status must remain current enough for the host to use it as a live view of expected attendance.
- Waitlist movement must occur in response to RSVP changes before the event starts, not through later manual reconciliation.
- RSVP handling must reflect event time boundaries consistently, because response eligibility changes at the event start time.

### Organizational Constraints
- The feature must support coordination between two user groups with different goals: hosts need visibility and control, while invitees need a simple way to communicate attendance intent.
- The scope is limited to attendance coordination for an event, not broader event operations or audience growth.
- Design decisions must preserve a clear boundary between what the host controls and what invitees control.
- The business outcome depends on reducing manual attendance tracking and confusion around limited spots, so constraints around response state, closure, and timing are central rather than optional.

## Step 06 - Facts, Assumptions, and Open Questions

### Facts
- A user can create an event.
- An event has a title, description, date/time, location, and optional max-capacity.
- The event creator becomes the host.
- The host can invite people by email.
- Each invitee receives a unique link.
- Each invitee can respond with Yes, No, or Maybe.
- The host can see an attendance dashboard with counts and a list of attendees.
- If an event has a max-capacity and it is reached, new Yes RSVPs go to a waitlist.
- A waitlisted attendee automatically moves to confirmed if a confirmed attendee changes their RSVP to No.
- The host can cancel the event at any time.
- The host can close the event to further responses at any time.
- An invitee can change their RSVP at any point before the event starts.
- After the event start time, all RSVPs are locked.

### Assumptions
- The event creator is an authenticated user.
- Invitees can use the unique link to respond without additional host action.
- Confirmed attendance corresponds to an invitee whose current RSVP is Yes.
- Canceling the event and closing it to further responses are different actions.
- RSVP locking is based on the event's defined start time.

### Open Questions
- Must the event creator be signed in to create an event?
- Must invitees authenticate before responding?
- What event details are visible to invitees through the unique link?
- Can the host edit event details after creation?
- Can the host add, resend, or revoke invitations after the initial invite?
- Are duplicate invitations to the same email allowed?
- Does the attendee list include only confirmed attendees, or also No, Maybe, and waitlisted invitees?
- What does "live" mean for the attendance dashboard?
- How is waitlist order determined?
- Does changing from Yes to Maybe free a confirmed spot?
- Can waitlisted invitees see that they are waitlisted?
- Is the host included in attendance counts?
- What happens if max-capacity is changed after RSVPs already exist?
- What is the exact difference between canceling an event and closing it to further responses?
- Are invitees notified when the event is canceled, closed, or moved off the waitlist?
- Which timezone determines the event start time and RSVP lock behavior?

## Step 07 - Actors and Key Workflows

### Actors
- Host (event creator)
- Invitee
- System (implicit)

### Workflows

#### 1. Create Event
- Type: user-facing
- Trigger: The host creates a new event.
- Main steps:
  - The host enters the event details.
  - The event is created with the provided details.
  - The host is associated with the event as its host.
- State changes:
  - A new event is created.
  - A host is assigned to the event.
- Dependencies:
  - Event details: title, description, date/time, location, optional max-capacity

#### 2. Invite People to Event
- Type: user-facing
- Trigger: The host invites people by email.
- Main steps:
  - The host provides invitee email addresses.
  - An invitation is created for each invitee.
  - A unique link is associated with each invitation.
  - Invitations are sent by email.
- State changes:
  - Invitations are created for the event.
  - Each invitee is associated with a unique invitation link.
- Dependencies:
  - Existing event
  - Host action
  - Invitee email addresses
  - Email sending

#### 3. Submit Initial RSVP
- Type: user-facing
- Trigger: An invitee opens their unique link and responds.
- Main steps:
  - The invitee opens the invitation link.
  - The invitee selects Yes, No, or Maybe.
  - The response is recorded if responses are still allowed.
  - The host can view the updated attendance state.
- State changes:
  - The invitee's RSVP state is set.
  - Attendance counts and attendee status may change.
- Dependencies:
  - Valid unique invite link
  - Event not closed to responses
  - Event not canceled
  - Event not yet started

#### 4. Process RSVP with Capacity Constraints
- Type: system
- Trigger: An invitee submits Yes for an event with max-capacity.
- Main steps:
  - The Yes response is evaluated against the event's current capacity state.
  - If capacity is available, the invitee is treated as confirmed.
  - If capacity has been reached, the invitee is placed on the waitlist.
- State changes:
  - The invitee is assigned a confirmed or waitlisted attendance state.
  - Attendance totals may change.
- Dependencies:
  - Event has a defined max-capacity
  - Current confirmed attendance state
  - Invitee submits Yes before the event starts

#### 5. Change RSVP Before Event Start
- Type: user-facing
- Trigger: An invitee changes their RSVP before the event starts.
- Main steps:
  - The invitee reopens the invitation link.
  - The invitee selects a new RSVP state.
  - The current RSVP state is updated if responses are still allowed.
  - The host can view the updated attendance state.
- State changes:
  - The invitee's RSVP state changes.
  - Capacity or waitlist state may change depending on the updated response.
- Dependencies:
  - Valid unique invite link
  - Event not closed to responses
  - Event not canceled
  - Event not yet started

#### 6. Promote Waitlisted Invitee
- Type: background
- Trigger: A confirmed attendee changes their RSVP to No before the event starts.
- Main steps:
  - A confirmed spot becomes available.
  - A waitlisted attendee is automatically moved to confirmed.
  - The attendance state is updated.
- State changes:
  - One confirmed attendee changes to No.
  - One waitlisted attendee changes to confirmed.
  - Attendance counts are updated.
- Dependencies:
  - Event has a defined max-capacity
  - At least one waitlisted attendee exists
  - RSVP change occurs before the event starts

#### 7. Close Event to Further Responses
- Type: user-facing
- Trigger: The host closes the event to further responses.
- Main steps:
  - The host closes the event to responses.
  - The event stops accepting new RSVP submissions and RSVP changes.
- State changes:
  - Event response status changes from open to closed.
- Dependencies:
  - Existing event
  - Host action

#### 8. Cancel Event
- Type: user-facing
- Trigger: The host cancels the event.
- Main steps:
  - The host cancels the event.
  - The event is marked as canceled.
  - Participation is no longer active for the event.
- State changes:
  - Event status changes to canceled.
- Dependencies:
  - Existing event
  - Host action

#### 9. Lock RSVPs at Event Start
- Type: background
- Trigger: The event reaches its start time.
- Main steps:
  - The event reaches its defined start time.
  - RSVP changes stop being allowed.
  - The current attendance state becomes fixed.
- State changes:
  - RSVP state changes from editable to locked.
- Dependencies:
  - Event date/time

#### 10. Blocked RSVP After Event Start
- Type: failure
- Trigger: An invitee attempts to submit or change an RSVP after the event has started.
- Main steps:
  - The invitee opens the invitation link and attempts to respond.
  - The attempt is rejected because the event has already started.
- State changes:
  - No RSVP state changes.
- Dependencies:
  - Event has already started

#### 11. Blocked RSVP After Closure or Cancellation
- Type: failure
- Trigger: An invitee attempts to submit or change an RSVP after the event is closed to responses or canceled.
- Main steps:
  - The invitee opens the invitation link and attempts to respond.
  - The attempt is rejected because responses are no longer allowed for the event.
- State changes:
  - No RSVP state changes.
- Dependencies:
  - Event is closed to responses or canceled

## Step 08 - Invariants

### Business Invariants

#### 1. Confirmed attendance never exceeds max-capacity.
- Statement: For any event with a defined max-capacity, the number of confirmed attendees must never be greater than that max-capacity.
- Break scenario: An event with max-capacity 50 has 51 confirmed attendees.
- Trigger: A Yes RSVP is accepted as confirmed after capacity has already been reached.
- Protection note: Every action that could increase confirmed attendance must enforce the capacity limit against the current event state.

#### 2. A Yes RSVP becomes waitlisted when capacity is full.
- Statement: For any event with a defined max-capacity, if confirmed attendance is equal to max-capacity, any new RSVP of Yes must be recorded as waitlisted rather than confirmed.
- Break scenario: An invitee submits Yes to a full event and is recorded as confirmed.
- Trigger: A new Yes RSVP is processed after confirmed attendance has reached max-capacity.
- Protection note: RSVP outcome must be determined from the current confirmed count at the time the Yes response is finalized.

#### 3. Waitlist promotion requires an actual confirmed vacancy before the event starts.
- Statement: A waitlisted attendee must move to confirmed only when confirmed attendance drops below max-capacity before the event start time.
- Break scenario: A waitlisted attendee becomes confirmed even though no confirmed spot is available, or after the event has started.
- Trigger: A promotion occurs without a preceding reduction in confirmed attendance, or after RSVP lock.
- Protection note: Promotion must be tied to both current capacity availability and the pre-start response window.

#### 4. A canceled event does not accept RSVP activity.
- Statement: Once an event is canceled, no RSVP may be created or changed for that event.
- Break scenario: An invitee changes RSVP after the event is canceled.
- Trigger: An RSVP submission or update is attempted after cancellation.
- Protection note: Event cancellation state must block all RSVP writes.

#### 5. A closed event does not accept RSVP activity.
- Statement: Once an event is closed to further responses, no RSVP may be created or changed for that event.
- Break scenario: An invitee submits or changes an RSVP after the host closes responses.
- Trigger: An RSVP submission or update is attempted after closure.
- Protection note: Event response status must be checked before accepting any RSVP change.

#### 6. RSVPs are locked at event start.
- Statement: Once the event start time is reached, no RSVP may be created or changed for that event.
- Break scenario: An invitee changes from No to Yes after the event start time.
- Trigger: An RSVP submission or update is attempted at or after the event start time.
- Protection note: Every RSVP write must be validated against the event start boundary at the time it is finalized.

### Data Integrity Invariants

#### 7. Every event has exactly one host, and that host is the event creator.
- Statement: Each event must have exactly one host, and that host must be the user who created the event.
- Break scenario: An event has no host, multiple hosts, or a host who is not the creator.
- Trigger: Event creation or later event changes produce an invalid host assignment.
- Protection note: Host identity must be established at event creation and remain consistent afterward.

#### 8. Every invitation belongs to exactly one event and exactly one unique link.
- Statement: Each invitation must be associated with exactly one event and exactly one unique invitation link, and that link must not be shared by multiple invitations.
- Break scenario: Two invitations share the same link, or one invitation points to multiple events.
- Trigger: Invitation creation or duplication produces conflicting invitation identities.
- Protection note: Invitation identity and invitation-link uniqueness must be enforced consistently.

#### 9. Every current RSVP has exactly one valid response state.
- Statement: For each invitation, the current RSVP state must be exactly one of Yes, No, or Maybe.
- Break scenario: An invitation has no current RSVP state after a response is recorded, or has an invalid state such as "Pending".
- Trigger: A response update writes an invalid or incomplete RSVP value.
- Protection note: RSVP writes must be limited to the allowed response states and must leave exactly one current state.

#### 10. An invitation never has conflicting current attendance states.
- Statement: For a single invitation, the current state must not simultaneously indicate more than one of the following: Yes, No, Maybe, confirmed, or waitlisted.
- Break scenario: The same invitee is simultaneously recorded as Yes and Maybe, or as confirmed and waitlisted.
- Trigger: Partial updates, duplicate writes, or incomplete state transitions.
- Protection note: State transitions must replace prior current state in a single controlled change.

#### 11. Attendance counts match current attendee state.
- Statement: Event attendance counts must always equal the current underlying attendee states for that event.
- Break scenario: The event shows 10 confirmed attendees while only 8 invitations are currently in confirmed state.
- Trigger: RSVP updates or waitlist promotions change attendee state without updating counts accordingly.
- Protection note: Counts must remain directly aligned with the current event attendance state.

### Authorization Invariants

#### 12. Only the host may cancel the event.
- Statement: Event cancellation may be performed only by the host of that event.
- Break scenario: An invitee cancels the event.
- Trigger: A non-host attempts the cancel action.
- Protection note: Event-cancel actions must verify host authority for the specific event.

#### 13. Only the host may close the event to further responses.
- Statement: Closing an event to further responses may be performed only by the host of that event.
- Break scenario: An invitee closes responses for the event.
- Trigger: A non-host attempts the close action.
- Protection note: Event-close actions must verify host authority for the specific event.

#### 14. An invitee may change only the RSVP associated with their own invitation link.
- Statement: An RSVP submission or change must apply only to the invitation identified by the unique link used for that response.
- Break scenario: One invitee changes another invitee's RSVP.
- Trigger: A response is submitted against an invitation other than the one identified by the provided link.
- Protection note: Every RSVP action must be bound to the specific invitation context.

### Concurrency Invariants

#### 15. Concurrent Yes responses never overfill the last available spot.
- Statement: If exactly one confirmed spot remains for a capacity-limited event, at most one concurrent Yes RSVP may be finalized as confirmed.
- Break scenario: Two invitees both become confirmed for the final available spot.
- Trigger: Multiple Yes RSVPs are finalized at the same time near the capacity boundary.
- Protection note: Confirmation decisions must be protected so concurrent processing cannot allocate the same remaining spot more than once.

#### 16. One freed spot promotes at most one waitlisted attendee.
- Statement: A single reduction of confirmed attendance by one attendee must result in promotion of no more than one waitlisted attendee to confirmed.
- Break scenario: One attendee changes from confirmed to No, and two waitlisted attendees become confirmed.
- Trigger: Duplicate or overlapping promotion handling for the same vacancy.
- Protection note: Promotion logic must ensure that one vacancy is consumed by at most one promotion.

#### 17. RSVP lock at event start overrides concurrent RSVP writes.
- Statement: Once the event start time is reached, no concurrent or in-flight RSVP write may be finalized successfully afterward.
- Break scenario: An RSVP submitted at the start boundary is accepted after the event has already entered the locked period.
- Trigger: An RSVP write overlaps with the event-start transition.
- Protection note: Final RSVP acceptance must use a single authoritative check against the locked state.

#### 18. Event closure or cancellation overrides concurrent RSVP writes.
- Statement: Once an event is closed to responses or canceled, no concurrent or in-flight RSVP write may be finalized successfully afterward.
- Break scenario: The host closes or cancels the event, but an overlapping RSVP update is still accepted.
- Trigger: An RSVP write overlaps with event closure or cancellation.
- Protection note: Final RSVP acceptance must be validated against the current event status at the time the change is committed.

## Step 09 - First-Pass High-Level Architecture

### Scope Basis
This architecture uses only:
- Confirmed facts from the feature description
- Explicit assumptions already identified:
  - The event creator is an authenticated user
  - Invitees can use the unique link to respond without additional host action
  - Confirmed attendance corresponds to current RSVP = Yes
  - Canceling the event and closing it to further responses are different actions
  - RSVP locking is based on the event's defined start time

### Components

#### 1. Event Service
- Responsibility: Create and manage events and event-level status.
- What it owns:
  - Event records
  - Event details: title, description, date/time, location, optional max-capacity
  - Host assignment for each event
  - Event status: active / canceled
  - Response status: open / closed
- Inputs:
  - Event creation request from host
  - Host action to close responses
  - Host action to cancel event
  - Reads of event state needed by other components
- Outputs:
  - Created event
  - Updated event status and response status
  - Event state used by other components
- Notes:
  - This is the source of truth for event-level state.

#### 2. Invitation Service
- Responsibility: Create invitations for an event and assign each invitation a unique link.
- What it owns:
  - Invitation records
  - Invitee email for each invitation
  - Unique invitation link for each invitation
  - Invitation-to-event relationship
- Inputs:
  - Host invitation request with invitee email addresses
  - Event identity from Event Service
- Outputs:
  - Created invitations
  - Unique links for invitees
  - Invitation context used during RSVP
- Notes:
  - This exists because invitation identity and unique-link ownership are explicit feature requirements.

#### 3. Email Dispatch
- Responsibility: Send invitation emails containing unique invitation links.
- What it owns:
  - Outbound invitation send requests
- Inputs:
  - Invitation details and unique links from Invitation Service
- Outputs:
  - Invitation emails sent to invitees
- Notes:
  - This is limited to invitation email delivery.

#### 4. RSVP Service
- Responsibility: Accept and update RSVP responses for an invitation, and enforce whether an RSVP action is allowed.
- What it owns:
  - Current RSVP state per invitation: Yes / No / Maybe
  - RSVP change rules for an invitation
  - Invitation validity checks for RSVP actions
  - Event-state enforcement for RSVP actions: open / closed / canceled
  - Time-based RSVP locking at the event start time
- Inputs:
  - Invitee response through unique link
  - Invitation context from Invitation Service
  - Event state and event date/time from Event Service
  - Capacity outcome from Capacity and Waitlist Service
- Outputs:
  - Recorded RSVP state
  - Rejected RSVP attempts when the invitation is invalid, the event is closed, the event is canceled, or the event has started
  - Updated RSVP state for attendance views
- Notes:
  - This component owns the rules that decide whether an RSVP submission or change is valid at the time of action.

#### 5. Capacity and Waitlist Service
- Responsibility: Apply capacity rules for Yes RSVPs and manage waitlist movement.
- What it owns:
  - Confirmed versus waitlisted status decisions for Yes RSVPs on capacity-limited events
  - Waitlist state for capacity-limited events
  - Waitlist ordering
  - Promotion logic when confirmed capacity becomes available
- Inputs:
  - RSVP state changes from RSVP Service
  - Event max-capacity from Event Service
  - Current attendance state from RSVP records
- Outputs:
  - Confirmed or waitlisted outcome for a Yes RSVP
  - Promotion of a waitlisted attendee when a confirmed attendee changes to No
  - Updated attendance state used by host-facing views
- Notes:
  - This exists because capacity enforcement and automatic waitlist promotion are core business rules with strict invariants.

#### 6. Attendance View
- Responsibility: Present the host's attendance dashboard for an event.
- What it owns:
  - Host-facing attendance counts
  - Host-facing attendee list
- Inputs:
  - Event state from Event Service
  - Current RSVP and attendance state from RSVP Service and Capacity and Waitlist Service
- Outputs:
  - Dashboard view for the host
- Notes:
  - This is limited to the explicitly stated dashboard needs: counts and attendee list.

### Interaction Summary
Control starts with the `Event Service` when the host creates an event. The host then uses the `Invitation Service` to create invitations, and `Email Dispatch` sends those invitations to invitees as a separate asynchronous step.

When an invitee uses a unique link, control passes to the `RSVP Service`. It validates the invitation, checks whether the event is open, not canceled, and not past its start time, and then accepts or rejects the RSVP action. If the response is `Yes` for a capacity-limited event, the `Capacity and Waitlist Service` decides whether that invitation is confirmed or waitlisted. If a confirmed attendee changes to `No`, the same component applies waitlist promotion according to its ordering and promotion rules. The `Attendance View` reads the resulting event, RSVP, and attendance state to show counts and attendee lists to the host.

The main synchronous boundary is the RSVP decision path, because invitation validity, event status, time-based locking, and capacity rules must be evaluated together to preserve the invariants. The main asynchronous boundary is invitation email delivery. This architecture supports the main workflows and invariants by keeping event state, invitation identity, RSVP lifecycle rules, and capacity/waitlist rules separate, with clear ownership for each.

## Step 10 - Data Ownership and State Model

### State Model Principles
- Each stateful concept has one source of truth.
- RSVP response state and attendance status are separate concepts.
- Event state is represented through event-level status plus time-relative state from the event start time.
- Confirmed versus waitlisted is represented as attendance status for an invitation within an event.

### 1. Event
- Name: Event
- Source of truth: `Event Service`
- Mutated by: `Event Service`
- Read by:
  - `Invitation Service`
  - `RSVP Service`
  - `Capacity and Waitlist Service`
  - `Attendance View`
- Derived state:
  - `Started` is derived from the event date/time relative to current time.
  - RSVP eligibility is derived from:
    - event status: active / canceled
    - response status: open / closed
    - whether the event has started
- Lifecycle:
  - Created
  - Active + open
  - Active + closed
  - Canceled
  - `Started` is a time-based derived condition that applies once the event start time is reached
- Notes:
  - The authoritative event-level state is:
    - event details
    - event status: active / canceled
    - response status: open / closed
    - event date/time
  - `Started` remains derived from event time rather than stored as a separate competing state.

### 2. Invitation
- Name: Invitation
- Source of truth: `Invitation Service`
- Mutated by: `Invitation Service`
- Read by:
  - `Email Dispatch`
  - `RSVP Service`
  - `Attendance View`
- Derived state:
  - None explicitly required.
- Lifecycle:
  - Created
  - Linked to exactly one event
  - Linked to exactly one invitee email
  - Linked to exactly one unique invitation link
  - Remains valid as the response context for that event unless blocked by event rules
- Notes:
  - Invitation identity is separate from RSVP state.
  - The invitation is the anchor that connects event, invitee email, and unique link.

### 3. RSVP
- Name: RSVP response state
- Source of truth: `RSVP Service`
- Mutated by: `RSVP Service`
- Read by:
  - `Capacity and Waitlist Service`
  - `Attendance View`
- Derived state:
  - None beyond the current response state itself.
- Lifecycle:
  - No response yet
  - Yes
  - No
  - Maybe
  - The current RSVP may change between valid response states only while:
    - the event has not started
    - the event is open to responses
    - the event is not canceled
  - RSVP cannot be created or changed after:
    - event start
    - event closed to responses
    - event canceled
- Notes:
  - RSVP state is the invitee's declared response.
  - Each invitation has exactly one current RSVP state at a time.
  - RSVP state must remain separate from attendance status because a `Yes` response may be either confirmed or waitlisted.

### 4. Attendance Status
- Name: Attendance status
- Source of truth: `Capacity and Waitlist Service`
- Mutated by: `Capacity and Waitlist Service`
- Read by:
  - `RSVP Service`
  - `Attendance View`
- Derived state:
  - Attendance status is computed from:
    - current RSVP state
    - event max-capacity
    - current confirmed occupancy
    - waitlist ordering
  - The computed result is the authoritative attendance decision for the invitation.
  - Relevant statuses in this design are:
    - confirmed
    - waitlisted
    - not applicable when RSVP is not `Yes`
- Lifecycle:
  - Not applicable
  - Confirmed
  - Waitlisted
  - Moves to `Confirmed` or `Waitlisted` only when the current RSVP is `Yes`
  - Moves to `Not applicable` when the current RSVP is not `Yes`
  - May move from `Waitlisted` to `Confirmed` when a confirmed spot becomes available before the event starts
- Notes:
  - Attendance status is a computed but authoritative classification owned by the `Capacity and Waitlist Service`.
  - It must always remain consistent with capacity invariants.
  - An invitation must never be both `Confirmed` and `Waitlisted` at the same time.
  - Invitations with RSVP `No`, `Maybe`, or no response must have attendance status `Not applicable`.

### Relationship Between RSVP State and Attendance Status
- RSVP state answers: what the invitee responded.
- Attendance status answers: how a `Yes` response is currently classified under capacity rules.
- These remain separate to avoid ambiguity.
- The allowed combinations are:
  - `Yes` + `Confirmed`
  - `Yes` + `Waitlisted`
  - `No` + `Not applicable`
  - `Maybe` + `Not applicable`
  - No response + `Not applicable`

### Mutation Ownership Summary
- `Event Service` is the only component allowed to change event details and event-level status.
- `Invitation Service` is the only component allowed to create and maintain invitation identity and unique-link ownership.
- `RSVP Service` is the only component allowed to change RSVP response state.
- `Capacity and Waitlist Service` is the only component allowed to assign and update attendance status.

### Potential Ambiguities to Keep Visible
- `Started` is operationally important but is best treated as derived from event date/time, not as a separate stored truth.
- The design does not define any invitation lifecycle beyond creation and use as the response context.
- The design does not define whether attendance counts are stored or derived; to avoid conflicting truth, counts should depend on RSVP state and attendance status rather than exist as an independent primary state.

## Step 11 - Trust Boundaries and Security Notes

### Trust Entry Points
- `Host event creation`: Trust enters when a user creates an event and becomes the host. This matters because host authority for later event actions begins from this identity.
- `Host invitation submission`: Trust enters when the host submits invitee email addresses for an event. This matters because invitation records and unique invitation links are created from this input.
- `Invitee unique-link access`: Trust enters when someone opens a unique invitation link and submits or changes an RSVP. This matters because the link defines the invitation context and the scope of invitee authority.
- `Host event control actions`: Trust enters when the host closes responses or cancels an event. This matters because these actions change participation rules for the entire event.
- `Unique invitation links as bearer credentials`: Each unique invitation link acts as a bearer credential for exactly one invitation. This matters because possession of the link grants RSVP authority for that invitation.

### Authorization Enforcement
- `Host-only event control`: Only the host of an event may cancel that event or close it to further responses. This matters because these are event-wide privileged actions.
- `Invitee authority is link-scoped`: An invitee may submit or change an RSVP only for the single invitation identified by the unique link they use. This matters because invitee authority is limited to one invitation context.
- `No cross-invitation access`: A person using one invitation link must not read, change, or affect any other invitation. This matters because invitees must not be able to act on behalf of other invitees.
- `Invitation validity is required for RSVP actions`: RSVP actions must be accepted only when tied to a valid invitation. This matters because the invitation link is the basis of invitee access.
- `Event state limits invitee authority`: Even with a valid link, RSVP creation or change is allowed only while the event is active, open to responses, and not started. This matters because invitee authority is conditional on event state.

### Tenant Isolation
- `All reads are event-scoped`: Event details, invitations, RSVP state, attendance status, and attendance views must be read only within the context of one event. This matters because host and invitee authority are defined per event.
- `All writes are event-scoped`: Event updates, invitation creation, RSVP changes, and attendance-status changes must apply only within the target event. This matters because a write in one event must never affect another event.
- `No cross-event invitation access`: A unique invitation link must resolve to exactly one invitation for exactly one event. This matters because invitee access must not cross event boundaries.
- `No cross-event capacity or waitlist effects`: Confirmed counts, waitlist status, and waitlist promotion must be evaluated only within a single event. This matters because capacity decisions for one event must never depend on another event's state.
- `Host visibility is event-scoped`: A host must view and act only on attendance data for the events they host. This matters because attendance data is isolated by event ownership.

### Sensitive Data / Privileged Operations
- `Sensitive data: invitee email addresses`: Email addresses are used to create invitations for a specific event. This matters because they identify invitees and are part of the invitation boundary.
- `Sensitive data: unique invitation links`: Unique invitation links grant RSVP access for a specific invitation. This matters because possession of the link grants authority to act on that invitation.
- `Sensitive data: RSVP and attendance state`: RSVP responses, confirmed status, and waitlist status are sensitive participation data. This matters because they reveal event participation intent and allocation outcomes.
- `Privileged operation: event cancellation`: Canceling an event changes RSVP eligibility for all invitees in that event. This matters because it is a host-only action with event-wide effect.
- `Privileged operation: closing responses`: Closing an event to further responses changes whether any invitee may still act. This matters because it is also a host-only event-wide action.
- `Privileged operation: confirmed versus waitlisted decisions`: Assigning confirmed or waitlisted status affects limited-capacity allocation. This matters because these decisions directly enforce core business rules.
- `Privileged operation: waitlist promotion`: Automatically moving a waitlisted attendee to confirmed changes attendance allocation without a new user request. This matters because internal system actions must remain constrained by event state, capacity rules, and timing invariants.

## Step 12 - Concurrency and Correctness Notes

### 1. Duplicate RSVP submission for the same invitation
- Workflow / State: `Submit Initial RSVP`, `Change RSVP Before Event Start`, RSVP state per invitation
- Risk: The same invitation submits the same effective RSVP action more than once.
- What can go wrong: The system records duplicate effective changes, applies repeated attendance-status updates, or produces incorrect counts for one logical action.
- Control note: RSVP processing must prevent one logical RSVP action from being applied more than once for the same invitation and requested state.

### 2. Concurrent Yes RSVPs competing for the last available spot
- Workflow / State: `Process RSVP with Capacity Constraints`, attendance status for capacity-limited events
- Risk: Multiple invitees submit `Yes` when only one confirmed spot remains.
- What can go wrong: More than one invitee is finalized as `Confirmed`, violating the max-capacity invariant.
- Control note: The capacity check and confirmation decision must occur atomically at one authoritative write point, so only one RSVP can claim the final available confirmed spot.

### 3. Waitlist promotion racing with RSVP updates
- Workflow / State: `Promote Waitlisted Invitee`, `Change RSVP Before Event Start`, attendance status transitions
- Risk: A confirmed attendee changes RSVP while other RSVP updates are changing attendance state.
- What can go wrong: One vacancy causes multiple promotions, promotion uses stale waitlist or attendance state, or a promotion is applied after the triggering conditions no longer hold.
- Control note: Vacancy creation, waitlist selection, and promotion must be protected as one ordered state transition against the current committed attendance state.

### 4. Stale attendance counts or attendee status
- Workflow / State: host attendance dashboard, RSVP state, attendance status
- Risk: The host reads attendance data while RSVP or waitlist updates are being committed.
- What can go wrong: Counts and attendee status are observed from different logical points in time, so the dashboard does not match the committed event state.
- Control note: Attendance reads must observe one consistent committed state snapshot so counts and attendee status are derived from the same logical event state.

### 5. Out-of-order RSVP after closure, cancellation, or event start
- Workflow / State: `Blocked RSVP After Event Start`, `Blocked RSVP After Closure or Cancellation`, event status and RSVP eligibility
- Risk: An RSVP request is delayed and arrives after the event is closed, canceled, or started.
- What can go wrong: A response initiated earlier is accepted after RSVP activity is no longer allowed, violating event-state and time-lock invariants.
- Control note: Final RSVP acceptance must be gated by the current committed event state and event-start condition at the moment the RSVP write is finalized.

### 6. Duplicate or retried waitlist promotion
- Workflow / State: `Promote Waitlisted Invitee`, attendance status
- Risk: The same promotion is retried or processed more than once.
- What can go wrong: Multiple invitees are promoted for one vacancy, or the same promotion is applied repeatedly.
- Control note: A single vacancy must be consumable only once, and one promotion decision must not be applied more than once to the attendance state.

### 7. RSVP update racing with host close action
- Workflow / State: `Change RSVP Before Event Start`, `Close Event to Further Responses`, event response status
- Risk: An invitee updates RSVP while the host closes responses.
- What can go wrong: An RSVP is committed after the event is already closed, or overlapping operations produce an outcome that does not match one final event state.
- Control note: RSVP writes and close-response actions must resolve against one authoritative event state at finalization, so closure blocks any overlapping RSVP that has not already been finalized.

### 8. RSVP update racing with host cancel action
- Workflow / State: `Submit Initial RSVP`, `Change RSVP Before Event Start`, `Cancel Event`, event status
- Risk: An invitee updates RSVP while the host cancels the event.
- What can go wrong: RSVP state changes are committed after cancellation, violating the invariant that canceled events do not accept RSVP activity.
- Control note: RSVP writes and event cancellation must resolve against one authoritative event state at finalization, so cancellation blocks any overlapping RSVP that has not already been finalized.

### 9. RSVP update racing with event start
- Workflow / State: `Lock RSVPs at Event Start`, RSVP state
- Risk: An RSVP arrives at the event-start boundary.
- What can go wrong: A response is accepted after the event has reached its start time, violating the RSVP lock invariant.
- Control note: RSVP acceptance must be decided against one authoritative event-start condition at the final write point.

### 10. Repeated changes to the same invitation in quick succession
- Workflow / State: RSVP state and attendance status for one invitation
- Risk: The same invitee submits multiple different RSVP changes close together, such as `Yes`, then `No`, then `Yes`.
- What can go wrong: RSVP state and attendance status diverge, stale intermediate state triggers incorrect promotion, or the final persisted state does not match the last accepted change.
- Control note: Updates for one invitation must be applied in a defined order, and RSVP state plus attendance status must finalize as one coherent current state.

### 11. Concurrent usage of the same invitation link by multiple actors
- Workflow / State: `Submit Initial RSVP`, `Change RSVP Before Event Start`, invitation-scoped RSVP authority
- Risk: The same unique invitation link is used simultaneously by more than one actor or client session.
- What can go wrong: Conflicting RSVP updates are submitted for the same invitation, and the final RSVP or attendance status becomes ambiguous or inconsistent.
- Control note: All writes through the same invitation link must resolve to one authoritative final RSVP state for that invitation, with conflicting overlapping updates ordered so only one final committed state remains.

## Step 13 - Scalability and Multi-Tenancy Notes

### Growth Axes
- `Number of events`: The total number of events is expected to grow over time, increasing stored event, invitation, RSVP, and attendance state.
- `Invitations per event`: Some events may have much larger invite lists than others, increasing invitation creation, email sending, attendance counting, and attendee-list reads for a single event.
- `RSVP updates`: RSVP activity grows both with total invitees and with repeat changes by the same invitees before the event starts.
- `Concurrent users`: Concurrency is likely to spike when many invitees respond or change RSVP at the same time.
- `Burst traffic`: RSVP traffic is likely to arrive in bursts, especially soon after invitations are sent and again near the event start time.
- `Host dashboard reads`: Hosts may repeatedly check attendance state as responses arrive, especially for active or nearly full events.

### Likely First Bottlenecks
- `Capacity allocation on Yes RSVP`: This is likely to become a bottleneck first for capacity-limited events because confirmation versus waitlist must remain correct under concurrent writes.
- `Waitlist promotion logic`: This is vulnerable when confirmed attendees drop out while other RSVP updates are occurring, because promotion must remain ordered and invariant-safe.
- `Attendance dashboard reads`: Large events with frequent RSVP changes can make counts and attendee lists expensive to keep current and consistent from one committed state.
- `Invitation lookup by unique link`: Every invitee response depends on resolving the unique link to one invitation and one event, so this path can become hot during response spikes.
- `Single-invitation write contention`: Repeated or overlapping updates for the same invitation link can create localized contention even when overall traffic is moderate.
- `Hot-event concentration`: A single large or highly active event can dominate RSVP writes, attendance reads, invitation-link lookups, and waitlist processing, making one event the primary source of system load.

### Current Sufficiency
- The current design is acceptable at small-to-medium scale because the core state model is narrow: one event, invitation, RSVP state, and attendance status per invitation context.
- It is also sufficient when most events are modest in size, most invitees respond only once or a few times, and high-contention capacity races are relatively uncommon.
- The separation of event state, invitation identity, RSVP state, and attendance status is sufficient for correctness because each has one clear source of truth.
- The design remains workable as long as attendance reads and RSVP writes stay fast enough that hosts and invitees do not experience noticeable delay during normal event activity.

### Future Redesign Triggers
- `Frequent contention on RSVP writes`: If RSVP write processing for active events shows sustained delay, repeated queueing, or visibly slower completion during response spikes, the current write path is no longer sufficient.
- `High contention at capacity boundaries`: If events often have many invitees racing for the last available confirmed spots, and confirmation decisions regularly compete at the final write point, capacity allocation has become a recurring hot path.
- `Repeated waitlist churn`: If large numbers of `Yes` to `No` changes trigger frequent promotion activity, and promotion work regularly overlaps with new RSVP writes, waitlist logic is becoming a sustained bottleneck.
- `Noticeable dashboard lag`: If hosts see delayed or stale counts or attendee lists during active response periods, attendance reads are no longer keeping pace with committed state changes.
- `Large single-event workloads`: If one event routinely has enough invitations or RSVP traffic to dominate overall activity, the design may need to change even if most other events remain small.
- `Deadline spikes`: If traffic near event start time or near host closure actions regularly causes overlapping write conflicts or delayed response finalization, the time-bound RSVP path has become a limiting factor.

### Tenant / Noisy-Neighbor Notes
- All core operations are event-scoped, which helps isolate correctness, but load is not automatically isolated just because state is scoped correctly.
- A very large event can dominate RSVP write contention, attendance reads, invitation-link lookups, and waitlist processing, creating disproportionate load relative to smaller events.
- A host managing many active events can generate repeated dashboard reads and invitation activity that compete with other hosts' traffic.
- Hot events near capacity or near start time are the most likely noisy neighbors because they concentrate write contention and read pressure on the same event-scoped state.
- Capacity and waitlist logic are especially sensitive to noisy-neighbor behavior because high activity on one event can consume disproportionate correctness-critical processing even though other events are unrelated.

## Step 14 - Risks and Failure Notes

### 1. Critical: Capacity over-allocation
- Risk: Confirmed attendance exceeds max-capacity.
- Failure shape: More invitees are recorded as `Confirmed` than the event allows, so the host sees an invalid attendee count and some invitees are told they have a confirmed spot when no valid spot exists.
- Cause: Capacity-sensitive `Yes` RSVPs are finalized without a single authoritative decision that protects the last available spots.
- Note: This is a direct correctness failure because it breaks a core business invariant.

### 2. Critical: Incorrect waitlist promotion
- Risk: Waitlist promotion does not match actual vacancy state.
- Failure shape: A waitlisted invitee is promoted without a real vacancy, more than one invitee is promoted for one freed spot, or a real vacancy is left unfilled.
- Cause: Promotion depends on current confirmed occupancy and waitlist state, and those conditions can change while promotion is being evaluated or retried.
- Note: This is a direct correctness failure because it breaks attendance-allocation rules.

### 3. Critical: RSVP accepted after it should be locked
- Risk: An RSVP is created or changed after event start, closure, or cancellation.
- Failure shape: The system records a new or changed RSVP even though the event has already started, been closed to responses, or been canceled.
- Cause: RSVP acceptance depends on current event state and event time, and delayed or overlapping writes can cross those boundaries before finalization.
- Note: This is a direct correctness failure because it breaks event-state and time-lock invariants.

### 4. High: Conflicting updates through the same invitation link
- Risk: Multiple actors or sessions use the same invitation link at nearly the same time.
- Failure shape: Conflicting RSVP updates target the same invitation, and the final RSVP or attendance status does not clearly reflect one ordered result.
- Cause: The unique invitation link is a bearer credential for one invitation, so concurrent use of that same link targets the same mutable RSVP state.
- Note: This is a link-scoped concurrency risk that can destabilize invitation-level correctness if final-state ordering is weak.

### 5. High: Duplicate RSVP processing
- Risk: The same RSVP action is processed more than once.
- Failure shape: One logical RSVP action causes multiple effective state transitions, repeated attendance-status changes, or incorrect use of confirmed capacity.
- Cause: Repeated submissions, retries, or duplicate processing apply the same invitation update more than once.
- Note: This risk is especially damaging for `Yes` RSVPs on capacity-limited events because duplicate processing can consume capacity incorrectly or trigger extra waitlist movement.

### 6. Medium: Stale attendance dashboard
- Risk: The host sees attendance counts or attendee status that lag behind committed changes.
- Failure shape: The dashboard shows counts that do not match the attendee list, or recent RSVP and waitlist changes are not yet reflected in the host view.
- Cause: The dashboard depends on rapidly changing RSVP and attendance state, especially during bursts of updates or waitlist churn.
- Note: This does not necessarily corrupt core state, but it makes host decisions less reliable.

### 7. High: Invitation email not delivered
- Risk: Invitees never receive the invitation email.
- Failure shape: The host believes invitees were invited, but those invitees do not receive the link and cannot respond.
- Cause: Invitation delivery depends on outbound email, which is outside the core event and RSVP state path.
- Note: This is a dependency failure with direct user-visible impact because invitee participation depends on email delivery.

### 8. High: Invitation link access failure
- Risk: Invitees receive an invitation but cannot use the unique link successfully.
- Failure shape: The invitee cannot reach the RSVP context or complete a response, even though the invitation exists.
- Cause: Invitee participation depends on resolving the unique link to one valid invitation and event context.
- Note: This is a high-impact dependency failure because the unique link is the only assumed invitee entry path.

### 9. Medium: Hot-event overload
- Risk: One large or highly active event dominates RSVP and attendance activity.
- Failure shape: RSVP finalization slows down, dashboard reads lag, and timing-sensitive updates around capacity or event start become less reliable for that event and potentially others.
- Cause: The design is event-scoped, so concentrated activity on one event creates localized pressure on invitation lookup, RSVP writes, capacity decisions, and attendance reads.
- Note: This is the main operational concentration risk in the current design.

### 10. High: Burst traffic near invitation send or event start
- Risk: RSVP traffic arrives in short, concentrated bursts.
- Failure shape: RSVP processing is delayed, overlapping write conflicts increase, and invitees near event deadlines see inconsistent acceptance or rejection timing.
- Cause: User activity naturally clusters soon after invitations are sent and again near the event start boundary.
- Note: This risk is significant because the highest-traffic moments also carry the strictest timing and capacity rules.

### 11. High: Waitlist churn under repeated RSVP changes
- Risk: Frequent `Yes` to `No` to `Yes` changes create unstable attendance state.
- Failure shape: Confirmed and waitlisted assignments change repeatedly, and invitees may see rapid changes in whether they hold a spot.
- Cause: Attendance status is computed from mutable RSVP state plus current capacity conditions, so repeated RSVP changes repeatedly reopen and reassign capacity.
- Note: This risk does not automatically break invariants, but it increases the likelihood of visible instability and concurrency-sensitive failures.

### 12. High: Assumption failure that invitation-link access is sufficient
- Risk: Invitees cannot reliably use the unique link without additional host intervention.
- Failure shape: Invitees are unable to self-serve their RSVP, and hosts must intervene manually even though the design assumes direct link-based participation.
- Cause: The design assumes the unique invitation link is a sufficient and usable authority mechanism for invitees.
- Note: If this assumption fails in real usage, the design becomes operationally incomplete.

### 13. Critical: Assumption failure that host identity is reliable
- Risk: The event creator identity is not reliable enough to anchor host authority.
- Failure shape: Host-only actions such as cancel or close responses become ambiguous or are attributed to the wrong person.
- Cause: The design roots host authority in event creation and depends on that identity for later privileged actions.
- Note: This is a foundational correctness and authorization risk because host control depends on it.

### 14. High: Assumption failure that confirmed attendance aligns cleanly with RSVP = Yes
- Risk: The assumed relationship between current RSVP `Yes` and confirmed attendance is incomplete or disputed.
- Failure shape: Attendance outcomes shown to hosts and invitees do not match the intended business meaning of confirmation, especially around capacity and waitlist behavior.
- Cause: The state model separates RSVP state from attendance status but still assumes `Yes` is the basis for confirmed classification.
- Note: If this assumption is wrong, the design becomes semantically unstable even if it remains internally consistent.

### 15. Critical: Cross-event data leakage or mutation
- Risk: Data or state changes from one event affect another event.
- Failure shape: A host sees invitations, RSVPs, or attendance data from a different event, or an RSVP or attendance update is applied to the wrong event.
- Cause: Event identity or invitation-to-event scoping is enforced incorrectly, so reads or writes escape the intended event boundary.
- Note: This is a direct tenant-isolation and correctness failure because all reads and writes in this design must remain strictly event-scoped.

## Step 15 - Alternatives Considered

### 1. Combined RSVP and Attendance Model
- Short description: Use one state model that directly represents outcomes such as `Yes-Confirmed`, `Yes-Waitlisted`, `No`, and `Maybe` instead of separating RSVP response state from attendance status.
- Why it is a plausible design choice: Capacity and waitlist behavior are tightly tied to `Yes` responses, so combining them into one model is a realistic simplification.
- Main advantages:
  - Fewer stateful concepts to manage.
  - Simpler host-facing reads because one state directly represents the current invitation outcome.
  - Less translation is needed between RSVP data and attendance classification.
- Main disadvantages:
  - It becomes harder to distinguish what the invitee chose from what the system assigned.
  - User intent and system-driven allocation are merged into one state, which makes reasoning about state changes less precise.
  - Waitlist and promotion transitions become harder to interpret because a single state change may reflect either a user action or an automatic system decision.
- Why it is not chosen now: The current design keeps RSVP response state separate from attendance status so user intent and system allocation remain distinct.

### 2. Unified RSVP and Capacity Decision Service
- Short description: Let one component both record RSVP state and decide confirmed versus waitlisted status, instead of separating RSVP lifecycle rules from capacity and waitlist rules.
- Why it is a plausible design choice: All of these decisions occur on the same write path, especially for `Yes` responses and RSVP changes.
- Main advantages:
  - Provides one authoritative decision point for RSVP acceptance and attendance classification.
  - Reduces coordination between components during correctness-sensitive RSVP writes.
  - Makes it easier to reason about one final decision for capacity-limited RSVP updates.
- Main disadvantages:
  - Combines distinct responsibilities: RSVP validity, event-state enforcement, capacity allocation, and waitlist promotion.
  - Makes one component responsible for both user-facing response rules and system-driven attendance allocation rules.
  - Increases the complexity of the central RSVP write path.
- Why it is not chosen now: The current design keeps RSVP lifecycle ownership separate from capacity and waitlist ownership so attendance allocation rules remain explicit and bounded.

### 3. Authenticated Invitee Access
- Short description: Require invitees to act through authenticated user identity rather than treating the unique invitation link as the authority boundary for RSVP.
- Why it is a plausible design choice: It is a realistic alternative to bearer-link access and would change how invitation authority and RSVP ownership are enforced.
- Main advantages:
  - Stronger binding between person and RSVP action.
  - Lower exposure from shared or reused invitation links.
  - Clearer attribution of who changed a response.
- Main disadvantages:
  - Adds more friction to the invitee RSVP path.
  - Does not match the current assumption that invitees can respond directly through the unique link.
  - Changes the trust model from invitation-based access to identity-based access.
- Why it is not chosen now: The current design is explicitly based on unique invitation links as the invitee access mechanism, and changing that would alter a foundational assumption.

### Tradeoffs in the Chosen Design
- `Separate RSVP state vs combined invitation outcome state`
  - Gain: The design keeps invitee intent separate from capacity-driven attendance classification.
  - Sacrifice: RSVP state and attendance status must be coordinated explicitly.

- `Dedicated capacity/waitlist ownership vs unified RSVP decision ownership`
  - Gain: Capacity and waitlist rules remain explicit, bounded, and independently understandable.
  - Sacrifice: The RSVP path must coordinate across component boundaries to produce a final outcome.

- `Strict correctness at RSVP finalization vs simpler write handling`
  - Gain: Capacity, event-state, and RSVP-lock invariants are protected at the point where a response is accepted or rejected.
  - Sacrifice: The RSVP write path becomes more contention-sensitive during bursts and near deadlines.

- `Consistent committed attendance views vs cheaper looser reads`
  - Gain: Host-visible counts and attendee status reflect one committed logical state.
  - Sacrifice: Attendance reads become more demanding during heavy RSVP churn.

- `Link-based invitee authority vs stronger identity binding`
  - Gain: Invitees can respond directly through the invitation link with low friction.
  - Sacrifice: RSVP authority is based on possession of the link rather than stronger person-level identity.

- `Event-scoped state ownership vs more globally optimized shared processing`
  - Gain: Event boundaries remain clear for correctness, isolation, and reasoning.
  - Sacrifice: A single hot event can dominate load and create localized contention.

- `Derived event-start state vs explicit stored started state`
  - Gain: The design avoids introducing a second competing source of truth for whether the event has started.
  - Sacrifice: Every RSVP decision must evaluate event time at the moment of action.

- `Simplicity now vs future extensibility`
  - Gain: The current design stays minimal and directly aligned to the confirmed feature scope.
  - Sacrifice: Later changes to attendance meaning, invitation authority, or event-state behavior may require deeper state-model or ownership changes rather than small extensions.

## Step 16 - Rollout / Migration Notes

1. Release Sequence
- Introduce `Event Service` support for event creation and event-level state first, because later invitation and RSVP behavior depends on one authoritative event record.
- Introduce `Invitation Service` and `Email Dispatch` next, so invitations and unique links can be created without yet enabling RSVP writes.
- Introduce `RSVP Service` with event-state checks and time-based locking before enabling capacity-limited behavior, so basic RSVP correctness is established first.
- Introduce `Capacity and Waitlist Service` after RSVP state is working correctly, because confirmed versus waitlisted decisions and promotion logic depend on stable RSVP and event-state handling.
- Expose the `Attendance View` after RSVP and attendance classification are producing correct committed state, so the host dashboard reflects stable data rather than transitional logic.

2. Backward Compatibility
- During rollout, event creation, invitation creation, and invitation-link access must continue to work for any events already using the new flow.
- If rollout is staged, events not yet enrolled must remain entirely outside the new RSVP and capacity path rather than partially using it.
- Old and new behavior can coexist safely only if each event is handled by one consistent behavior set for event state, RSVP handling, and attendance classification.

3. Data / State Migration
- No existing data migration is required if this feature is introduced as a new event and RSVP flow with no prior event, invitation, or RSVP records.
- If there is no pre-existing event RSVP system, no backfill is needed because all state begins at event creation and invitation creation under the new model.
- If any pre-existing event or RSVP data already exists, it must not be partially interpreted by the new capacity, waitlist, or lock rules unless it can satisfy the same invariants and state definitions.

4. Feature Flags / Gradual Rollout
- Rollout should be staged by event scope, so only selected events use the full RSVP flow at first.
- The highest-risk gates are:
  - RSVP write handling
  - capacity and waitlist decisions
  - time-based RSVP locking
  - host close / cancel behavior
- Invitation creation and link generation can be enabled before capacity-limited behavior, but capacity and waitlist should be gated together because they share correctness rules.
- The host attendance dashboard should be gated with the RSVP and attendance-state path it depends on, so hosts do not see mixed old/new event state.

5. Rollback Strategy
- Rollback must stop new use of the affected behavior without rewriting already-committed event, invitation, RSVP, or attendance state.
- If a rollout issue affects invitation sending or dashboard reads, rollback can disable those entry points while preserving existing event and RSVP records.
- If a rollout issue affects RSVP correctness, rollback must block new RSVP writes for affected events rather than allow further inconsistent state changes.
- Rollback must not reinterpret already-committed confirmed or waitlisted outcomes under a different rule set mid-event, because that would risk corrupting attendance state and capacity invariants.

6. Operational Sensitivity
- The most sensitive rollout areas are:
  - capacity allocation for `Yes` RSVPs
  - automatic waitlist promotion
  - RSVP rejection after event close, cancel, or start
  - unique invitation link resolution
- These areas must be monitored closely for visible failures such as:
  - confirmed attendance exceeding capacity
  - waitlist promotion occurring incorrectly or repeatedly
  - RSVP changes being accepted after they should be blocked
  - invitees failing to access the correct invitation context
  - host dashboard counts not matching current attendee state
- Early rollout should pay particular attention to burst periods, especially soon after invitations are sent and near event start, because those periods stress both correctness and timing boundaries.

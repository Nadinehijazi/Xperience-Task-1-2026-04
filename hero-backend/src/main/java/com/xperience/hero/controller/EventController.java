package com.xperience.hero.controller;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.Event;
import com.xperience.hero.domain.Invitation;
import com.xperience.hero.domain.RsvpStatus;
import com.xperience.hero.dto.CreateEventRequest;
import com.xperience.hero.dto.CreateInvitationsRequest;
import com.xperience.hero.dto.CreateInvitationsResponse;
import com.xperience.hero.dto.DashboardCountsResponse;
import com.xperience.hero.dto.DashboardInvitationResponse;
import com.xperience.hero.dto.EventDashboardResponse;
import com.xperience.hero.dto.EventResponse;
import com.xperience.hero.dto.HostActionRequest;
import com.xperience.hero.dto.InvitationResponse;
import com.xperience.hero.service.EventService;
import com.xperience.hero.service.InvitationService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;
    private final InvitationService invitationService;

    public EventController(EventService eventService, InvitationService invitationService) {
        this.eventService = eventService;
        this.invitationService = invitationService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EventResponse createEvent(@Valid @RequestBody CreateEventRequest request) {
        Event event = eventService.createEvent(
            request.title(),
            request.description(),
            request.startDateTime(),
            request.location(),
            request.maxCapacity(),
            request.hostIdentifier()
        );
        return toEventResponse(event);
    }

    @PostMapping("/{eventId}/invitations")
    @ResponseStatus(HttpStatus.CREATED)
    public CreateInvitationsResponse createInvitations(
        @PathVariable Long eventId,
        @Valid @RequestBody CreateInvitationsRequest request
    ) {
        List<Invitation> invitations = invitationService.createInvitations(
            eventId,
            request.hostIdentifier(),
            request.inviteeEmails()
        );
        List<InvitationResponse> invitationResponses = invitations.stream()
            .map(this::toInvitationResponse)
            .toList();
        return new CreateInvitationsResponse(eventId, invitationResponses);
    }

    @GetMapping("/{eventId}/dashboard")
    public EventDashboardResponse getEventDashboard(
        @PathVariable Long eventId,
        @RequestParam String hostIdentifier
    ) {
        Event event = eventService.getEventById(eventId);
        List<Invitation> invitations = invitationService.getInvitationsForEvent(eventId, hostIdentifier);

        DashboardCountsResponse counts = new DashboardCountsResponse(
            countByRsvpStatus(invitations, RsvpStatus.NO_RESPONSE),
            countByRsvpStatus(invitations, RsvpStatus.YES),
            countByRsvpStatus(invitations, RsvpStatus.NO),
            countByRsvpStatus(invitations, RsvpStatus.MAYBE),
            countByAttendanceStatus(invitations, AttendanceStatus.CONFIRMED),
            countByAttendanceStatus(invitations, AttendanceStatus.WAITLISTED)
        );

        List<DashboardInvitationResponse> invitationResponses = invitations.stream()
            .map(this::toDashboardInvitationResponse)
            .toList();

        return new EventDashboardResponse(toEventResponse(event), counts, invitationResponses);
    }

    @PostMapping("/{eventId}/close")
    public EventResponse closeEventToResponses(
        @PathVariable Long eventId,
        @Valid @RequestBody HostActionRequest request
    ) {
        Event event = eventService.closeEventToResponses(eventId, request.hostIdentifier());
        return toEventResponse(event);
    }

    @PostMapping("/{eventId}/cancel")
    public EventResponse cancelEvent(
        @PathVariable Long eventId,
        @Valid @RequestBody HostActionRequest request
    ) {
        Event event = eventService.cancelEvent(eventId, request.hostIdentifier());
        return toEventResponse(event);
    }

    private EventResponse toEventResponse(Event event) {
        return new EventResponse(
            event.getId(),
            event.getTitle(),
            event.getDescription(),
            event.getStartDateTime(),
            event.getLocation(),
            event.getMaxCapacity(),
            event.getHostIdentifier(),
            event.getEventStatus(),
            event.getResponseStatus(),
            event.getCreatedAt(),
            event.getUpdatedAt()
        );
    }

    private InvitationResponse toInvitationResponse(Invitation invitation) {
        return new InvitationResponse(
            invitation.getId(),
            invitation.getEvent().getId(),
            invitation.getInviteeEmail(),
            invitation.getInviteToken(),
            invitation.getRsvpStatus(),
            invitation.getAttendanceStatus(),
            invitation.getWaitlistedAt(),
            invitation.getCreatedAt(),
            invitation.getUpdatedAt()
        );
    }

    private DashboardInvitationResponse toDashboardInvitationResponse(Invitation invitation) {
        return new DashboardInvitationResponse(
            invitation.getId(),
            invitation.getInviteeEmail(),
            invitation.getRsvpStatus(),
            invitation.getAttendanceStatus(),
            invitation.getWaitlistedAt()
        );
    }

    private long countByRsvpStatus(List<Invitation> invitations, RsvpStatus rsvpStatus) {
        return invitations.stream()
            .filter(invitation -> invitation.getRsvpStatus() == rsvpStatus)
            .count();
    }

    private long countByAttendanceStatus(List<Invitation> invitations, AttendanceStatus attendanceStatus) {
        return invitations.stream()
            .filter(invitation -> invitation.getAttendanceStatus() == attendanceStatus)
            .count();
    }
}

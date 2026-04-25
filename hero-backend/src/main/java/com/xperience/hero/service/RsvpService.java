package com.xperience.hero.service;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.Event;
import com.xperience.hero.domain.EventStatus;
import com.xperience.hero.domain.Invitation;
import com.xperience.hero.domain.ResponseStatus;
import com.xperience.hero.domain.RsvpStatus;
import com.xperience.hero.repository.InvitationRepository;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.NoSuchElementException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RsvpService {

    private final InvitationRepository invitationRepository;

    @Transactional
    public Invitation submitOrUpdateRsvp(String inviteToken, RsvpStatus requestedStatus) {
        Invitation invitation = invitationRepository.findByInviteToken(inviteToken)
            .orElseThrow(() -> new NoSuchElementException("Invitation not found for token."));

        validateRequestedRsvp(requestedStatus);

        Event event = invitation.getEvent();
        ensureRsvpAllowed(event);

        RsvpStatus currentStatus = invitation.getRsvpStatus();
        AttendanceStatus currentAttendanceStatus = invitation.getAttendanceStatus();

        if (currentStatus == requestedStatus) {
            return invitation;
        }

        if (requestedStatus == RsvpStatus.YES) {
            applyYesResponse(invitation);
            return invitationRepository.save(invitation);
        }

        invitation.setRsvpStatus(requestedStatus);
        invitation.setAttendanceStatus(AttendanceStatus.NOT_APPLICABLE);
        invitation.setWaitlistedAt(null);
        invitationRepository.save(invitation);

        if (currentStatus == RsvpStatus.YES && currentAttendanceStatus == AttendanceStatus.CONFIRMED) {
            promoteEarliestWaitlisted(event.getId(), event.getMaxCapacity());
        }

        return invitation;
    }

    private void validateRequestedRsvp(RsvpStatus requestedStatus) {
        if (requestedStatus == null || requestedStatus == RsvpStatus.NO_RESPONSE) {
            throw new IllegalArgumentException("Requested RSVP status must be YES, NO, or MAYBE.");
        }
    }

    private void ensureRsvpAllowed(Event event) {
        if (event.getEventStatus() == EventStatus.CANCELED) {
            throw new IllegalStateException("RSVP is not allowed because the event is canceled.");
        }
        if (event.getResponseStatus() == ResponseStatus.CLOSED) {
            throw new IllegalStateException("RSVP is not allowed because responses are closed.");
        }
        if (hasEventStarted(event)) {
            throw new IllegalStateException("RSVP is not allowed because the event has started.");
        }
    }

    private boolean hasEventStarted(Event event) {
        return !event.getStartDateTime().isAfter(LocalDateTime.now());
    }

    private void applyYesResponse(Invitation invitation) {
        Event event = invitation.getEvent();
        invitation.setRsvpStatus(RsvpStatus.YES);

        if (event.getMaxCapacity() == null) {
            markConfirmed(invitation);
            return;
        }

        long confirmedCount = invitationRepository.countByEvent_IdAndAttendanceStatus(
            event.getId(),
            AttendanceStatus.CONFIRMED
        );

        if (confirmedCount < event.getMaxCapacity()) {
            markConfirmed(invitation);
            return;
        }

        markWaitlisted(invitation);
    }

    private void promoteEarliestWaitlisted(Long eventId, Integer maxCapacity) {
        if (maxCapacity == null) {
            return;
        }

        invitationRepository.findFirstByEvent_IdAndAttendanceStatusOrderByWaitlistedAtAscIdAsc(
                eventId,
                AttendanceStatus.WAITLISTED
            )
            .ifPresent(this::markAndSavePromotedInvitation);
    }

    private void markAndSavePromotedInvitation(Invitation invitation) {
        markConfirmed(invitation);
        invitationRepository.save(invitation);
    }

    private void markConfirmed(Invitation invitation) {
        invitation.setAttendanceStatus(AttendanceStatus.CONFIRMED);
        invitation.setWaitlistedAt(null);
    }

    private void markWaitlisted(Invitation invitation) {
        invitation.setAttendanceStatus(AttendanceStatus.WAITLISTED);
        if (invitation.getWaitlistedAt() == null) {
            invitation.setWaitlistedAt(Instant.now());
        }
    }
}

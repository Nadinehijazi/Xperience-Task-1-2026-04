package com.xperience.hero.service;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.Event;
import com.xperience.hero.domain.Invitation;
import com.xperience.hero.domain.RsvpStatus;
import com.xperience.hero.repository.EventRepository;
import com.xperience.hero.repository.InvitationRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class InvitationService {

    private final EventRepository eventRepository;
    private final InvitationRepository invitationRepository;

    @Transactional
    public List<Invitation> createInvitations(Long eventId, String hostIdentifier, List<String> inviteeEmails) {
        Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new NoSuchElementException("Event not found: " + eventId));

        assertHostOwnership(event, hostIdentifier);

        List<Invitation> invitations = new ArrayList<>();
        for (String inviteeEmail : inviteeEmails) {
            Invitation invitation = new Invitation();
            invitation.setEvent(event);
            invitation.setInviteeEmail(inviteeEmail);
            invitation.setInviteToken(generateUniqueInviteToken());
            invitation.setRsvpStatus(RsvpStatus.NO_RESPONSE);
            invitation.setAttendanceStatus(AttendanceStatus.NOT_APPLICABLE);
            invitation.setWaitlistedAt(null);
            invitations.add(invitation);
        }

        return invitationRepository.saveAll(invitations);
    }

    @Transactional(readOnly = true)
    public Invitation getInvitationByToken(String inviteToken) {
        return invitationRepository.findByInviteToken(inviteToken)
            .orElseThrow(() -> new NoSuchElementException("Invitation not found for token."));
    }

    @Transactional(readOnly = true)
    public List<Invitation> getInvitationsForEvent(Long eventId, String hostIdentifier) {
        Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new NoSuchElementException("Event not found: " + eventId));

        assertHostOwnership(event, hostIdentifier);
        return invitationRepository.findAllByEvent_Id(eventId);
    }

    private String generateUniqueInviteToken() {
        String token;
        do {
            token = UUID.randomUUID().toString();
        } while (invitationRepository.existsByInviteToken(token));
        return token;
    }

    private void assertHostOwnership(Event event, String hostIdentifier) {
        if (!event.getHostIdentifier().equals(hostIdentifier)) {
            throw new IllegalStateException("Only the host may modify invitations for this event.");
        }
    }
}

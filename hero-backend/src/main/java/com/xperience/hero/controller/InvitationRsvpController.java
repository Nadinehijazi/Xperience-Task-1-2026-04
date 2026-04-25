package com.xperience.hero.controller;

import com.xperience.hero.domain.Event;
import com.xperience.hero.domain.Invitation;
import com.xperience.hero.dto.InvitationRsvpResponse;
import com.xperience.hero.dto.SubmitRsvpRequest;
import com.xperience.hero.service.RsvpService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/invitations")
public class InvitationRsvpController {

    private final RsvpService rsvpService;

    public InvitationRsvpController(RsvpService rsvpService) {
        this.rsvpService = rsvpService;
    }

    @PostMapping("/{inviteToken}/rsvp")
    public InvitationRsvpResponse submitOrUpdateRsvp(
        @PathVariable String inviteToken,
        @Valid @RequestBody SubmitRsvpRequest request
    ) {
        Invitation invitation = rsvpService.submitOrUpdateRsvp(inviteToken, request.rsvpStatus());
        return toInvitationRsvpResponse(invitation);
    }

    private InvitationRsvpResponse toInvitationRsvpResponse(Invitation invitation) {
        Event event = invitation.getEvent();
        return new InvitationRsvpResponse(
            event.getId(),
            invitation.getInviteeEmail(),
            invitation.getRsvpStatus(),
            invitation.getAttendanceStatus(),
            invitation.getWaitlistedAt(),
            event.getTitle(),
            event.getDescription(),
            event.getStartDateTime(),
            event.getLocation()
        );
    }
}

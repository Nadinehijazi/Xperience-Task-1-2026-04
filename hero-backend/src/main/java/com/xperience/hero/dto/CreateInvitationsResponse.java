package com.xperience.hero.dto;

import java.util.List;

public record CreateInvitationsResponse(Long eventId, List<InvitationResponse> invitations) {
}

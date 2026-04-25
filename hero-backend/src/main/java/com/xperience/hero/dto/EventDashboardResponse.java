package com.xperience.hero.dto;

import java.util.List;

public record EventDashboardResponse(
    EventResponse event,
    DashboardCountsResponse counts,
    List<DashboardInvitationResponse> invitations
) {
}

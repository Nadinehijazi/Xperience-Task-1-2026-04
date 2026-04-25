package com.xperience.hero.dto;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.RsvpStatus;
import java.time.Instant;

public record DashboardInvitationResponse(
    Long id,
    String inviteeEmail,
    RsvpStatus rsvpStatus,
    AttendanceStatus attendanceStatus,
    Instant waitlistedAt
) {
}

package com.xperience.hero.dto;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.RsvpStatus;
import java.time.Instant;

public record InvitationResponse(
    Long id,
    Long eventId,
    String inviteeEmail,
    String inviteToken,
    RsvpStatus rsvpStatus,
    AttendanceStatus attendanceStatus,
    Instant waitlistedAt,
    Instant createdAt,
    Instant updatedAt
) {
}

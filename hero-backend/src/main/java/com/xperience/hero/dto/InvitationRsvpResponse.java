package com.xperience.hero.dto;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.RsvpStatus;
import java.time.Instant;
import java.time.LocalDateTime;

public record InvitationRsvpResponse(
    Long eventId,
    String inviteeEmail,
    RsvpStatus rsvpStatus,
    AttendanceStatus attendanceStatus,
    Instant waitlistedAt,
    String title,
    String description,
    LocalDateTime startDateTime,
    String location
) {
}

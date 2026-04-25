package com.xperience.hero.dto;

import com.xperience.hero.domain.EventStatus;
import com.xperience.hero.domain.ResponseStatus;
import java.time.Instant;
import java.time.LocalDateTime;

public record EventResponse(
    Long id,
    String title,
    String description,
    LocalDateTime startDateTime,
    String location,
    Integer maxCapacity,
    String hostIdentifier,
    EventStatus eventStatus,
    ResponseStatus responseStatus,
    Instant createdAt,
    Instant updatedAt
) {
}

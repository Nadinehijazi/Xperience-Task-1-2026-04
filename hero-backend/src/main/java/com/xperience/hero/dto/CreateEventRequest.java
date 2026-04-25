package com.xperience.hero.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.time.LocalDateTime;

public record CreateEventRequest(
    @NotBlank String title,
    @NotBlank String description,
    @NotNull @Future LocalDateTime startDateTime,
    @NotBlank String location,
    @Positive Integer maxCapacity,
    @NotBlank String hostIdentifier
) {
}

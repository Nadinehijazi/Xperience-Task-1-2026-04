package com.xperience.hero.dto;

import com.xperience.hero.domain.RsvpStatus;
import jakarta.validation.constraints.NotNull;

public record SubmitRsvpRequest(@NotNull RsvpStatus rsvpStatus) {
}

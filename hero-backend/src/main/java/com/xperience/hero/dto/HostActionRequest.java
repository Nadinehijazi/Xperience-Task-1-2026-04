package com.xperience.hero.dto;

import jakarta.validation.constraints.NotBlank;

public record HostActionRequest(@NotBlank String hostIdentifier) {
}

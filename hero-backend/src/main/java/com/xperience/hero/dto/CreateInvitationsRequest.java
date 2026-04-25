package com.xperience.hero.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record CreateInvitationsRequest(
    @NotBlank String hostIdentifier,
    @NotEmpty List<@Email @NotBlank String> inviteeEmails
) {
}

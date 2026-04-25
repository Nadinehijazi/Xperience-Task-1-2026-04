package com.xperience.hero.dto;

public record DashboardCountsResponse(
    long noResponse,
    long yes,
    long no,
    long maybe,
    long confirmed,
    long waitlisted
) {
}

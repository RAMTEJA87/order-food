package com.smartdhaba.dto;

import java.time.Instant;

public record HealthResponse(
        String status,
        String service,
        String database,
        String flywayVersion,
        Instant timestamp
) {}

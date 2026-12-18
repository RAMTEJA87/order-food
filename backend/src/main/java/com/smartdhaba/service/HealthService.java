package com.smartdhaba.service;

import com.smartdhaba.dto.HealthResponse;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.MigrationInfo;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class HealthService {

    private final JdbcTemplate jdbcTemplate;
    private final Flyway flyway;

    public HealthResponse checkHealth() {
        Integer dbCheck = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
        String dbStatus = (dbCheck != null && dbCheck == 1) ? "UP" : "DOWN";
        MigrationInfo current = flyway.info().current();
        String flywayVersion = (current != null && current.getVersion() != null)
                ? current.getVersion().getVersion()
                : "none";

        return new HealthResponse(
                "UP".equals(dbStatus) ? "UP" : "DEGRADED",
                "smart-dhaba-backend",
                dbStatus,
                flywayVersion,
                Instant.now()
        );
    }
}

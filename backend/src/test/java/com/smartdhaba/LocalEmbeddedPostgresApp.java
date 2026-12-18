package com.smartdhaba;

import org.springframework.boot.SpringApplication;

/**
 * Convenience launcher for local development when Docker/PostgreSQL is not installed.
 * Run with: mvn spring-boot:test-run -Dspring-boot.run.main-class=com.smartdhaba.LocalEmbeddedPostgresApp
 */
public class LocalEmbeddedPostgresApp {

    public static void main(String[] args) {
        SpringApplication.from(SmartDhabaApplication::main)
                .with(PostgresTestConfig.class)
                .run(args);
    }
}

package com.smartdhaba.exception;

import java.time.Instant;
import java.util.List;

public record ApiErrorResponse(
        Instant timestamp,
        int status,
        String code,
        String message,
        List<FieldErrorItem> fieldErrors
) {
    public record FieldErrorItem(String field, String message) {}
}

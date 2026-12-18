package com.smartdhaba.dto;

import java.util.UUID;

public record ComboItemDto(
        UUID id,
        String componentLabel,
        int quantity,
        int sortOrder
) {}

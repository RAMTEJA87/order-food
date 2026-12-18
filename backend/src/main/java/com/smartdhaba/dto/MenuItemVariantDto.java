package com.smartdhaba.dto;

import java.util.UUID;

public record MenuItemVariantDto(
        UUID id,
        String labelEn,
        String labelTe,
        String label,
        Integer pricePaise,
        int sortOrder,
        boolean isDefault
) {}

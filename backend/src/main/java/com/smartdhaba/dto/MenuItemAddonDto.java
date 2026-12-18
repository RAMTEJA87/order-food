package com.smartdhaba.dto;

import java.util.UUID;

public record MenuItemAddonDto(
        UUID id,
        String slug,
        String nameEn,
        String nameTe,
        String name,
        Integer pricePaise,
        boolean isAvailable,
        boolean needsOwnerReview,
        String reviewNote
) {}

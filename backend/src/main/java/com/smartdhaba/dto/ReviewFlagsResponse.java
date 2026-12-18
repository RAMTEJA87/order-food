package com.smartdhaba.dto;

import java.util.List;
import java.util.UUID;

public record ReviewFlagsResponse(
        int flaggedItemsCount,
        int unreviewedTeluguCount,
        int flaggedAddonsCount,
        List<FlaggedItemSummary> items,
        List<MenuItemAddonDto> addons
) {
    public record FlaggedItemSummary(
            UUID id,
            String slug,
            String nameEn,
            String nameTe,
            String categoryNameEn,
            Integer basePricePaise,
            boolean isAvailable,
            boolean needsOwnerReview,
            boolean teReviewed,
            String reviewNote
    ) {}
}

package com.smartdhaba.dto;

import com.smartdhaba.entity.enums.DietType;
import com.smartdhaba.entity.enums.KitchenStation;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public record MenuItemDto(
        UUID id,
        UUID categoryId,
        String categorySlug,
        String categoryNameEn,
        String categoryNameTe,
        String categoryName,
        KitchenStation categoryStation,
        String slug,
        String nameEn,
        String nameTe,
        String name,
        String descriptionEn,
        String descriptionTe,
        String description,
        DietType dietType,
        Integer basePricePaise,
        boolean supportsSpiceLevel,
        boolean isAvailable,
        boolean isPopular,
        boolean isCombo,
        boolean isDailySpecial,
        String imageUrl,
        boolean teReviewed,
        boolean needsOwnerReview,
        String reviewNote,
        OffsetDateTime priceUpdatedAt,
        List<MenuItemVariantDto> variants,
        List<ComboItemDto> comboComponents
) {}

package com.smartdhaba.dto;

import java.math.BigDecimal;

public record PublicRestaurantSettingsResponse(
        String restaurantName,
        String tagline,
        String address,
        String phone,
        String whatsappNumber,
        String servicesSummary,
        String houseRule,
        String cuisineSummary,
        String defaultLanguage,
        String gstin,
        BigDecimal gstPercentage,
        BigDecimal serviceChargePercentage
) {}

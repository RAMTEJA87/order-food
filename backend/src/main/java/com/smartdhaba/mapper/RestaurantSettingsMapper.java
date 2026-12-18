package com.smartdhaba.mapper;

import com.smartdhaba.dto.PublicRestaurantSettingsResponse;
import com.smartdhaba.entity.RestaurantSettings;
import org.springframework.stereotype.Component;

@Component
public class RestaurantSettingsMapper {

    public PublicRestaurantSettingsResponse toPublicResponse(RestaurantSettings settings) {
        return new PublicRestaurantSettingsResponse(
                settings.getRestaurantName(),
                settings.getTagline(),
                settings.getAddress(),
                settings.getPhone(),
                settings.getWhatsappNumber(),
                settings.getServicesSummary(),
                settings.getHouseRule(),
                settings.getCuisineSummary(),
                settings.getDefaultLanguage(),
                settings.getGstin(),
                settings.getGstPercentage(),
                settings.getServiceChargePercentage()
        );
    }
}

package com.smartdhaba.service;

import com.smartdhaba.dto.PublicRestaurantSettingsResponse;
import com.smartdhaba.entity.RestaurantSettings;
import com.smartdhaba.exception.ResourceNotFoundException;
import com.smartdhaba.mapper.RestaurantSettingsMapper;
import com.smartdhaba.repository.RestaurantSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RestaurantSettingsService {

    private final RestaurantSettingsRepository repository;
    private final RestaurantSettingsMapper mapper;

    @Transactional(readOnly = true)
    public PublicRestaurantSettingsResponse getPublicSettings() {
        RestaurantSettings settings = repository.findFirstByActiveTrue()
                .orElseThrow(() -> new ResourceNotFoundException("Active restaurant settings not configured"));
        return mapper.toPublicResponse(settings);
    }
}

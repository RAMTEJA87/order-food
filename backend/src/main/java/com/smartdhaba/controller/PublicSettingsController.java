package com.smartdhaba.controller;

import com.smartdhaba.dto.PublicRestaurantSettingsResponse;
import com.smartdhaba.service.RestaurantSettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/settings")
@RequiredArgsConstructor
public class PublicSettingsController {

    private final RestaurantSettingsService settingsService;

    @GetMapping("/public")
    public ResponseEntity<PublicRestaurantSettingsResponse> getPublicSettings() {
        return ResponseEntity.ok(settingsService.getPublicSettings());
    }
}

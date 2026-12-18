package com.smartdhaba.controller;

import com.smartdhaba.dto.ReviewFlagsResponse;
import com.smartdhaba.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/menu")
@RequiredArgsConstructor
public class AdminMenuReviewController {

    private final MenuService menuService;

    @GetMapping("/review-flags")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ReviewFlagsResponse> getReviewFlags() {
        return ResponseEntity.ok(menuService.getReviewFlags());
    }
}

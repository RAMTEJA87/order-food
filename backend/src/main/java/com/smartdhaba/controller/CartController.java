package com.smartdhaba.controller;

import com.smartdhaba.dto.CartQuoteRequest;
import com.smartdhaba.dto.CartQuoteResponse;
import com.smartdhaba.service.CartPricingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartPricingService cartPricingService;

    @PostMapping("/quote")
    public ResponseEntity<CartQuoteResponse> quoteCart(@Valid @RequestBody CartQuoteRequest request) {
        return ResponseEntity.ok(cartPricingService.calculateQuote(request));
    }
}

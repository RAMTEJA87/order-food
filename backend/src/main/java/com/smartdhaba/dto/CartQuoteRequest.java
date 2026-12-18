package com.smartdhaba.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.UUID;

public record CartQuoteRequest(
        @NotEmpty(message = "Cart must contain at least one item")
        @Valid
        List<CartLineRequest> items
) {
    public record CartLineRequest(
            @NotNull(message = "menuItemId is required")
            UUID menuItemId,
            UUID variantId,
            List<UUID> addonIds,
            @Min(value = 1, message = "Quantity must be at least 1")
            @Max(value = 50, message = "Quantity cannot exceed 50 per line")
            int quantity,
            @Size(max = 30)
            String spiceLevel,
            @Size(max = 200)
            String specialInstructions
    ) {}
}

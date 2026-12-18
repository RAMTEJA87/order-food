package com.smartdhaba.dto;

import java.time.OffsetDateTime;
import java.util.List;

public record MenuCatalogResponse(
        OffsetDateTime lastPriceUpdate,
        List<CategoryDto> categories,
        List<MenuItemAddonDto> addons,
        List<MenuItemDto> items
) {}

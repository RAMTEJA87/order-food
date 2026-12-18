package com.smartdhaba.dto;

import com.smartdhaba.entity.enums.KitchenStation;
import java.util.UUID;

public record CategoryDto(
        UUID id,
        String slug,
        String nameEn,
        String nameTe,
        String name,
        int sortOrder,
        String sectionGroup,
        KitchenStation station,
        boolean active
) {}

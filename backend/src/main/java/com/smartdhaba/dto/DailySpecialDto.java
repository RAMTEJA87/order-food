package com.smartdhaba.dto;

import java.time.LocalDate;
import java.util.UUID;

public record DailySpecialDto(
        UUID id,
        LocalDate specialDate,
        String noteEn,
        String noteTe,
        String note,
        MenuItemDto menuItem
) {}

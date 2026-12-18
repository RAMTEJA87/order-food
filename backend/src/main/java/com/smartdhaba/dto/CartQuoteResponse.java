package com.smartdhaba.dto;

import java.util.List;
import java.util.UUID;

public record CartQuoteResponse(
        int subtotalPaise,
        int gstPaise,
        int serviceChargePaise,
        int totalPaise,
        boolean suggestBread,
        List<QuotedLineItem> lines
) {
    public record QuotedLineItem(
            UUID menuItemId,
            String itemNameEn,
            String itemNameTe,
            UUID variantId,
            String variantLabelEn,
            String variantLabelTe,
            int unitPricePaise,
            int addonsUnitTotalPaise,
            int quantity,
            int lineTotalPaise,
            List<QuotedAddon> addons
    ) {}

    public record QuotedAddon(
            UUID id,
            String nameEn,
            String nameTe,
            int pricePaise
    ) {}
}

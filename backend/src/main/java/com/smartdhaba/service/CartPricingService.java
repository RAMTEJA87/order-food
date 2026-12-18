package com.smartdhaba.service;

import com.smartdhaba.dto.CartQuoteRequest;
import com.smartdhaba.dto.CartQuoteRequest.CartLineRequest;
import com.smartdhaba.dto.CartQuoteResponse;
import com.smartdhaba.dto.CartQuoteResponse.QuotedAddon;
import com.smartdhaba.dto.CartQuoteResponse.QuotedLineItem;
import com.smartdhaba.entity.MenuItem;
import com.smartdhaba.entity.MenuItemAddon;
import com.smartdhaba.entity.MenuItemVariant;
import com.smartdhaba.entity.RestaurantSettings;
import com.smartdhaba.exception.BadRequestException;
import com.smartdhaba.exception.ResourceNotFoundException;
import com.smartdhaba.repository.MenuItemAddonRepository;
import com.smartdhaba.repository.MenuItemRepository;
import com.smartdhaba.repository.RestaurantSettingsRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CartPricingService {

    private final MenuItemRepository menuItemRepository;
    private final MenuItemAddonRepository addonRepository;
    private final RestaurantSettingsRepository settingsRepository;

    @Transactional(readOnly = true)
    public CartQuoteResponse calculateQuote(CartQuoteRequest request) {
        List<QuotedLineItem> quotedLines = new ArrayList<>();
        int subtotalPaise = 0;
        boolean hasCurry = false;
        boolean hasBread = false;

        for (CartLineRequest line : request.items()) {
            MenuItem item = menuItemRepository.findDetailById(line.menuItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Menu item not found: " + line.menuItemId()));

            if (!item.isAvailable()) {
                throw new BadRequestException("Item is currently unavailable: " + item.getNameEn());
            }

            ResolvedUnitPrice resolved = resolveUnitPrice(item, line.variantId());
            List<QuotedAddon> quotedAddons = resolveAddons(line.addonIds());
            int addonsUnitTotal = quotedAddons.stream().mapToInt(QuotedAddon::pricePaise).sum();
            int lineTotal = Math.multiplyExact(Math.addExact(resolved.unitPricePaise(), addonsUnitTotal), line.quantity());

            subtotalPaise = Math.addExact(subtotalPaise, lineTotal);

            String sectionGroup = item.getCategory().getSectionGroup();
            if ("CURRIES".equalsIgnoreCase(sectionGroup)) {
                hasCurry = true;
            } else if ("BREADS".equalsIgnoreCase(sectionGroup)) {
                hasBread = true;
            }

            quotedLines.add(new QuotedLineItem(
                    item.getId(),
                    item.getNameEn(),
                    item.getNameTe(),
                    resolved.variantId(),
                    resolved.variantLabelEn(),
                    resolved.variantLabelTe(),
                    resolved.unitPricePaise(),
                    addonsUnitTotal,
                    line.quantity(),
                    lineTotal,
                    quotedAddons
            ));
        }

        RestaurantSettings settings = settingsRepository.findFirstByActiveTrue().orElse(null);
        int gstPaise = calculatePercentagePaise(subtotalPaise, settings != null ? settings.getGstPercentage() : null);
        int serviceChargePaise = calculatePercentagePaise(
                subtotalPaise, settings != null ? settings.getServiceChargePercentage() : null);
        int totalPaise = Math.addExact(subtotalPaise, Math.addExact(gstPaise, serviceChargePaise));

        return new CartQuoteResponse(
                subtotalPaise,
                gstPaise,
                serviceChargePaise,
                totalPaise,
                hasCurry && !hasBread,
                quotedLines
        );
    }

    public ResolvedUnitPrice resolveUnitPrice(MenuItem item, UUID variantId) {
        List<MenuItemVariant> variants = item.getVariants();
        if (!variants.isEmpty()) {
            MenuItemVariant selected;
            if (variantId != null) {
                selected = variants.stream()
                        .filter(v -> v.getId().equals(variantId))
                        .findFirst()
                        .orElseThrow(() -> new BadRequestException(
                                "Invalid variant for item " + item.getNameEn()));
            } else {
                selected = variants.stream()
                        .filter(MenuItemVariant::isDefaultVariant)
                        .findFirst()
                        .orElse(variants.get(0));
            }
            if (selected.getPricePaise() == null || selected.getPricePaise() <= 0) {
                throw new BadRequestException("Variant price is not configured for " + item.getNameEn());
            }
            return new ResolvedUnitPrice(
                    selected.getId(),
                    selected.getLabelEn(),
                    selected.getLabelTe(),
                    selected.getPricePaise());
        }

        if (variantId != null) {
            throw new BadRequestException("Item does not support variants: " + item.getNameEn());
        }
        if (item.getBasePricePaise() == null || item.getBasePricePaise() <= 0) {
            throw new BadRequestException("Item price is not configured: " + item.getNameEn());
        }
        return new ResolvedUnitPrice(null, null, null, item.getBasePricePaise());
    }

    public List<QuotedAddon> resolveAddons(List<UUID> addonIds) {
        if (addonIds == null || addonIds.isEmpty()) {
            return List.of();
        }
        List<QuotedAddon> result = new ArrayList<>();
        for (UUID addonId : addonIds) {
            MenuItemAddon addon = addonRepository.findById(addonId)
                    .orElseThrow(() -> new ResourceNotFoundException("Add-on not found: " + addonId));
            if (!addon.isAvailable() || addon.getPricePaise() == null || addon.getPricePaise() <= 0) {
                throw new BadRequestException("Add-on is unavailable or unpriced: " + addon.getNameEn());
            }
            result.add(new QuotedAddon(addon.getId(), addon.getNameEn(), addon.getNameTe(), addon.getPricePaise()));
        }
        return result;
    }

    public int calculatePercentagePaise(int basePaise, BigDecimal percentage) {
        if (percentage == null || percentage.compareTo(BigDecimal.ZERO) <= 0) {
            return 0;
        }
        return BigDecimal.valueOf(basePaise)
                .multiply(percentage)
                .divide(BigDecimal.valueOf(100), 0, RoundingMode.HALF_UP)
                .intValueExact();
    }

    public record ResolvedUnitPrice(
            UUID variantId,
            String variantLabelEn,
            String variantLabelTe,
            int unitPricePaise
    ) {}
}

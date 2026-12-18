package com.smartdhaba.mapper;

import com.smartdhaba.dto.CategoryDto;
import com.smartdhaba.dto.ComboItemDto;
import com.smartdhaba.dto.DailySpecialDto;
import com.smartdhaba.dto.MenuItemAddonDto;
import com.smartdhaba.dto.MenuItemDto;
import com.smartdhaba.dto.MenuItemVariantDto;
import com.smartdhaba.dto.ReviewFlagsResponse.FlaggedItemSummary;
import com.smartdhaba.entity.Category;
import com.smartdhaba.entity.ComboItem;
import com.smartdhaba.entity.DailySpecial;
import com.smartdhaba.entity.MenuItem;
import com.smartdhaba.entity.MenuItemAddon;
import com.smartdhaba.entity.MenuItemVariant;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class MenuMapper {

    public CategoryDto toCategoryDto(Category category, String lang) {
        return new CategoryDto(
                category.getId(),
                category.getSlug(),
                category.getNameEn(),
                category.getNameTe(),
                pick(lang, category.getNameEn(), category.getNameTe()),
                category.getSortOrder(),
                category.getSectionGroup(),
                category.getStation(),
                category.isActive()
        );
    }

    public MenuItemVariantDto toVariantDto(MenuItemVariant variant, String lang) {
        return new MenuItemVariantDto(
                variant.getId(),
                variant.getLabelEn(),
                variant.getLabelTe(),
                pick(lang, variant.getLabelEn(), variant.getLabelTe()),
                variant.getPricePaise(),
                variant.getSortOrder(),
                variant.isDefaultVariant()
        );
    }

    public ComboItemDto toComboItemDto(ComboItem comboItem) {
        return new ComboItemDto(
                comboItem.getId(),
                comboItem.getComponentLabel(),
                comboItem.getQuantity(),
                comboItem.getSortOrder()
        );
    }

    public MenuItemAddonDto toAddonDto(MenuItemAddon addon, String lang) {
        return new MenuItemAddonDto(
                addon.getId(),
                addon.getSlug(),
                addon.getNameEn(),
                addon.getNameTe(),
                pick(lang, addon.getNameEn(), addon.getNameTe()),
                addon.getPricePaise(),
                addon.isAvailable(),
                addon.isNeedsOwnerReview(),
                addon.getReviewNote()
        );
    }

    public MenuItemDto toMenuItemDto(
            MenuItem item,
            String lang,
            boolean isDailySpecial,
            List<ComboItem> comboItems) {
        Category cat = item.getCategory();
        List<MenuItemVariantDto> variantDtos = item.getVariants().stream()
                .map(v -> toVariantDto(v, lang))
                .toList();
        List<ComboItemDto> comboDtos = comboItems.stream()
                .map(this::toComboItemDto)
                .toList();

        return new MenuItemDto(
                item.getId(),
                cat.getId(),
                cat.getSlug(),
                cat.getNameEn(),
                cat.getNameTe(),
                pick(lang, cat.getNameEn(), cat.getNameTe()),
                cat.getStation(),
                item.getSlug(),
                item.getNameEn(),
                item.getNameTe(),
                pick(lang, item.getNameEn(), item.getNameTe()),
                item.getDescriptionEn(),
                item.getDescriptionTe(),
                pick(lang, item.getDescriptionEn(), item.getDescriptionTe()),
                item.getDietType(),
                item.getBasePricePaise(),
                item.isSupportsSpiceLevel(),
                item.isAvailable(),
                item.isPopular(),
                item.isCombo(),
                isDailySpecial,
                item.getImageUrl(),
                item.isTeReviewed(),
                item.isNeedsOwnerReview(),
                item.getReviewNote(),
                item.getPriceUpdatedAt(),
                variantDtos,
                comboDtos
        );
    }

    public DailySpecialDto toDailySpecialDto(
            DailySpecial special,
            String lang,
            List<ComboItem> comboItems) {
        return new DailySpecialDto(
                special.getId(),
                special.getSpecialDate(),
                special.getNoteEn(),
                special.getNoteTe(),
                pick(lang, special.getNoteEn(), special.getNoteTe()),
                toMenuItemDto(special.getMenuItem(), lang, true, comboItems)
        );
    }

    public FlaggedItemSummary toFlaggedItemSummary(MenuItem item) {
        return new FlaggedItemSummary(
                item.getId(),
                item.getSlug(),
                item.getNameEn(),
                item.getNameTe(),
                item.getCategory().getNameEn(),
                item.getBasePricePaise(),
                item.isAvailable(),
                item.isNeedsOwnerReview(),
                item.isTeReviewed(),
                item.getReviewNote()
        );
    }

    private String pick(String lang, String en, String te) {
        if ("te".equalsIgnoreCase(lang) && te != null && !te.isBlank()) {
            return te;
        }
        return en;
    }
}

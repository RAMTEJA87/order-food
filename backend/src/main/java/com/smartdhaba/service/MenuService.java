package com.smartdhaba.service;

import com.smartdhaba.dto.CategoryDto;
import com.smartdhaba.dto.DailySpecialDto;
import com.smartdhaba.dto.MenuCatalogResponse;
import com.smartdhaba.dto.MenuItemAddonDto;
import com.smartdhaba.dto.MenuItemDto;
import com.smartdhaba.dto.ReviewFlagsResponse;
import com.smartdhaba.entity.ComboItem;
import com.smartdhaba.entity.DailySpecial;
import com.smartdhaba.entity.MenuItem;
import com.smartdhaba.entity.MenuItemAddon;
import com.smartdhaba.entity.enums.DietType;
import com.smartdhaba.exception.ResourceNotFoundException;
import com.smartdhaba.mapper.MenuMapper;
import com.smartdhaba.repository.CategoryRepository;
import com.smartdhaba.repository.ComboItemRepository;
import com.smartdhaba.repository.DailySpecialRepository;
import com.smartdhaba.repository.MenuItemAddonRepository;
import com.smartdhaba.repository.MenuItemRepository;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MenuService {

    private static final ZoneId IST_ZONE = ZoneId.of("Asia/Kolkata");

    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;
    private final MenuItemAddonRepository addonRepository;
    private final ComboItemRepository comboItemRepository;
    private final DailySpecialRepository dailySpecialRepository;
    private final MenuMapper menuMapper;

    @Transactional(readOnly = true)
    public MenuCatalogResponse getMenuCatalog(String lang, DietType diet, String query, String categorySlug) {
        String normalizedLang = normalizeLang(lang);
        String normalizedQuery = query != null ? query.trim().toLowerCase(Locale.ROOT) : "";
        String normalizedCategory = categorySlug != null ? categorySlug.trim().toLowerCase(Locale.ROOT) : "";

        List<CategoryDto> categories = categoryRepository.findAllByActiveTrueOrderBySortOrderAsc().stream()
                .map(c -> menuMapper.toCategoryDto(c, normalizedLang))
                .toList();

        List<MenuItemAddonDto> addons = addonRepository.findAllByOrderBySortOrderAsc().stream()
                .map(a -> menuMapper.toAddonDto(a, normalizedLang))
                .toList();

        List<MenuItem> allItems = menuItemRepository.findAllActiveCatalog();
        OffsetDateTime lastPriceUpdate = allItems.stream()
                .map(MenuItem::getPriceUpdatedAt)
                .max(OffsetDateTime::compareTo)
                .orElse(null);

        Set<UUID> specialItemIds = dailySpecialRepository.findActiveForDate(LocalDate.now(IST_ZONE)).stream()
                .map(ds -> ds.getMenuItem().getId())
                .collect(Collectors.toSet());

        List<UUID> comboIds = allItems.stream()
                .filter(MenuItem::isCombo)
                .map(MenuItem::getId)
                .toList();

        Map<UUID, List<ComboItem>> comboMap = comboIds.isEmpty()
                ? Map.of()
                : comboItemRepository.findAllByComboMenuItemIdInOrderBySortOrderAsc(comboIds).stream()
                        .collect(Collectors.groupingBy(ci -> ci.getComboMenuItem().getId()));

        List<MenuItemDto> filteredItems = allItems.stream()
                .filter(item -> diet == null || item.getDietType() == diet)
                .filter(item -> normalizedCategory.isEmpty()
                        || item.getCategory().getSlug().equalsIgnoreCase(normalizedCategory))
                .filter(item -> matchesSearch(item, normalizedQuery))
                .map(item -> menuMapper.toMenuItemDto(
                        item,
                        normalizedLang,
                        specialItemIds.contains(item.getId()),
                        comboMap.getOrDefault(item.getId(), Collections.emptyList())))
                .toList();

        return new MenuCatalogResponse(lastPriceUpdate, categories, addons, filteredItems);
    }

    @Transactional(readOnly = true)
    public MenuItemDto getMenuItemById(UUID id, String lang) {
        String normalizedLang = normalizeLang(lang);
        MenuItem item = menuItemRepository.findDetailById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Menu item not found: " + id));
        boolean isSpecial = dailySpecialRepository.findActiveForDate(LocalDate.now(IST_ZONE)).stream()
                .anyMatch(ds -> ds.getMenuItem().getId().equals(id));
        List<ComboItem> comboItems = item.isCombo()
                ? comboItemRepository.findAllByComboMenuItemIdOrderBySortOrderAsc(id)
                : List.of();
        return menuMapper.toMenuItemDto(item, normalizedLang, isSpecial, comboItems);
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> getCategories(String lang) {
        String normalizedLang = normalizeLang(lang);
        return categoryRepository.findAllByActiveTrueOrderBySortOrderAsc().stream()
                .map(c -> menuMapper.toCategoryDto(c, normalizedLang))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DailySpecialDto> getDailySpecials(String lang) {
        String normalizedLang = normalizeLang(lang);
        List<DailySpecial> specials = dailySpecialRepository.findActiveForDate(LocalDate.now(IST_ZONE));
        List<UUID> comboIds = specials.stream()
                .map(DailySpecial::getMenuItem)
                .filter(MenuItem::isCombo)
                .map(MenuItem::getId)
                .toList();
        Map<UUID, List<ComboItem>> comboMap = comboIds.isEmpty()
                ? Map.of()
                : comboItemRepository.findAllByComboMenuItemIdInOrderBySortOrderAsc(comboIds).stream()
                        .collect(Collectors.groupingBy(ci -> ci.getComboMenuItem().getId()));

        return specials.stream()
                .map(ds -> menuMapper.toDailySpecialDto(
                        ds,
                        normalizedLang,
                        comboMap.getOrDefault(ds.getMenuItem().getId(), List.of())))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<MenuItemAddonDto> getAddons(String lang) {
        String normalizedLang = normalizeLang(lang);
        return addonRepository.findAllByOrderBySortOrderAsc().stream()
                .map(a -> menuMapper.toAddonDto(a, normalizedLang))
                .toList();
    }

    @Transactional(readOnly = true)
    public ReviewFlagsResponse getReviewFlags() {
        List<MenuItem> flaggedItems = menuItemRepository.findReviewFlaggedItems();
        List<MenuItemAddon> flaggedAddons = addonRepository.findAllByOrderBySortOrderAsc().stream()
                .filter(MenuItemAddon::isNeedsOwnerReview)
                .toList();

        int needsOwnerCount = (int) flaggedItems.stream().filter(MenuItem::isNeedsOwnerReview).count();
        int unreviewedTeCount = (int) flaggedItems.stream().filter(m -> !m.isTeReviewed()).count();

        return new ReviewFlagsResponse(
                needsOwnerCount,
                unreviewedTeCount,
                flaggedAddons.size(),
                flaggedItems.stream().map(menuMapper::toFlaggedItemSummary).toList(),
                flaggedAddons.stream().map(a -> menuMapper.toAddonDto(a, "en")).toList()
        );
    }

    private boolean matchesSearch(MenuItem item, String query) {
        if (query.isEmpty()) {
            return true;
        }
        return containsIgnoreCase(item.getNameEn(), query)
                || containsIgnoreCase(item.getNameTe(), query)
                || containsIgnoreCase(item.getDescriptionEn(), query)
                || containsIgnoreCase(item.getDescriptionTe(), query)
                || containsIgnoreCase(item.getCategory().getNameEn(), query)
                || containsIgnoreCase(item.getCategory().getNameTe(), query);
    }

    private boolean containsIgnoreCase(String value, String query) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(query);
    }

    private String normalizeLang(String lang) {
        return "te".equalsIgnoreCase(lang) ? "te" : "en";
    }
}

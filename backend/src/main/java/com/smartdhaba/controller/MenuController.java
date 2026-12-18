package com.smartdhaba.controller;

import com.smartdhaba.dto.CategoryDto;
import com.smartdhaba.dto.DailySpecialDto;
import com.smartdhaba.dto.MenuCatalogResponse;
import com.smartdhaba.dto.MenuItemAddonDto;
import com.smartdhaba.dto.MenuItemDto;
import com.smartdhaba.entity.enums.DietType;
import com.smartdhaba.service.MenuService;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class MenuController {

    private final MenuService menuService;

    @GetMapping("/menu")
    public ResponseEntity<MenuCatalogResponse> getMenu(
            @RequestParam(defaultValue = "en") String lang,
            @RequestParam(required = false) DietType diet,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(menuService.getMenuCatalog(lang, diet, q, category));
    }

    @GetMapping("/menu/{id}")
    public ResponseEntity<MenuItemDto> getMenuItem(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "en") String lang) {
        return ResponseEntity.ok(menuService.getMenuItemById(id, lang));
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryDto>> getCategories(
            @RequestParam(defaultValue = "en") String lang) {
        return ResponseEntity.ok(menuService.getCategories(lang));
    }

    @GetMapping("/specials")
    public ResponseEntity<List<DailySpecialDto>> getSpecials(
            @RequestParam(defaultValue = "en") String lang) {
        return ResponseEntity.ok(menuService.getDailySpecials(lang));
    }

    @GetMapping("/addons")
    public ResponseEntity<List<MenuItemAddonDto>> getAddons(
            @RequestParam(defaultValue = "en") String lang) {
        return ResponseEntity.ok(menuService.getAddons(lang));
    }
}

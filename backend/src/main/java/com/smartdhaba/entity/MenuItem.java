package com.smartdhaba.entity;

import com.smartdhaba.entity.enums.DietType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "menu_items")
@Getter
@Setter
@NoArgsConstructor
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(nullable = false, unique = true, length = 150)
    private String slug;

    @Column(name = "name_en", nullable = false, length = 200)
    private String nameEn;

    @Column(name = "name_te", nullable = false, length = 200)
    private String nameTe;

    @Column(name = "description_en", columnDefinition = "TEXT")
    private String descriptionEn;

    @Column(name = "description_te", columnDefinition = "TEXT")
    private String descriptionTe;

    @Enumerated(EnumType.STRING)
    @Column(name = "diet_type", nullable = false, length = 20)
    private DietType dietType;

    @Column(name = "base_price_paise")
    private Integer basePricePaise;

    @Column(name = "supports_spice_level", nullable = false)
    private boolean supportsSpiceLevel = true;

    @Column(name = "is_available", nullable = false)
    private boolean available = true;

    @Column(name = "is_popular", nullable = false)
    private boolean popular = false;

    @Column(name = "is_combo", nullable = false)
    private boolean combo = false;

    @Column(name = "image_url", columnDefinition = "TEXT")
    private String imageUrl;

    @Column(name = "te_reviewed", nullable = false)
    private boolean teReviewed = false;

    @Column(name = "needs_owner_review", nullable = false)
    private boolean needsOwnerReview = false;

    @Column(name = "review_note", columnDefinition = "TEXT")
    private String reviewNote;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(name = "price_updated_at", nullable = false)
    private OffsetDateTime priceUpdatedAt = OffsetDateTime.now();

    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt = OffsetDateTime.now();

    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt = OffsetDateTime.now();

    @OneToMany(mappedBy = "menuItem", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<MenuItemVariant> variants = new ArrayList<>();

    @OneToMany(mappedBy = "comboMenuItem", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<ComboItem> comboItems = new ArrayList<>();
}

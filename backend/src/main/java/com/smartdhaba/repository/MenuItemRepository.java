package com.smartdhaba.repository;

import com.smartdhaba.entity.MenuItem;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MenuItemRepository extends JpaRepository<MenuItem, UUID> {

    @Query("""
            SELECT DISTINCT m FROM MenuItem m
            JOIN FETCH m.category c
            LEFT JOIN FETCH m.variants v
            WHERE c.active = true
            ORDER BY c.sortOrder ASC, m.sortOrder ASC
            """)
    List<MenuItem> findAllActiveCatalog();

    @Query("""
            SELECT DISTINCT m FROM MenuItem m
            JOIN FETCH m.category c
            LEFT JOIN FETCH m.variants v
            WHERE m.id = :id
            """)
    Optional<MenuItem> findDetailById(@Param("id") UUID id);

    Optional<MenuItem> findBySlug(String slug);

    @Query("""
            SELECT DISTINCT m FROM MenuItem m
            JOIN FETCH m.category c
            WHERE m.needsOwnerReview = true OR m.teReviewed = false
            ORDER BY m.needsOwnerReview DESC, c.sortOrder ASC, m.sortOrder ASC
            """)
    List<MenuItem> findReviewFlaggedItems();

    long countByCategorySlug(String slug);
}

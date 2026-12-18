package com.smartdhaba.repository;

import com.smartdhaba.entity.MenuItemVariant;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuItemVariantRepository extends JpaRepository<MenuItemVariant, UUID> {
}

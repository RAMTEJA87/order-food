package com.smartdhaba.repository;

import com.smartdhaba.entity.MenuItemAddon;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuItemAddonRepository extends JpaRepository<MenuItemAddon, UUID> {

    List<MenuItemAddon> findAllByOrderBySortOrderAsc();
}

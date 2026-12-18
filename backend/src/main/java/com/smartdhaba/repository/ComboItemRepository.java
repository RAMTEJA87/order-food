package com.smartdhaba.repository;

import com.smartdhaba.entity.ComboItem;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComboItemRepository extends JpaRepository<ComboItem, UUID> {

    List<ComboItem> findAllByComboMenuItemIdInOrderBySortOrderAsc(Collection<UUID> comboMenuItemIds);

    List<ComboItem> findAllByComboMenuItemIdOrderBySortOrderAsc(UUID comboMenuItemId);
}

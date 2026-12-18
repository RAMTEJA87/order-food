package com.smartdhaba.repository;

import com.smartdhaba.entity.DailySpecial;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface DailySpecialRepository extends JpaRepository<DailySpecial, UUID> {

    @Query("""
            SELECT ds FROM DailySpecial ds
            JOIN FETCH ds.menuItem m
            JOIN FETCH m.category c
            WHERE ds.active = true AND ds.specialDate = :specialDate
            ORDER BY c.sortOrder ASC, m.sortOrder ASC
            """)
    List<DailySpecial> findActiveForDate(@Param("specialDate") LocalDate specialDate);
}

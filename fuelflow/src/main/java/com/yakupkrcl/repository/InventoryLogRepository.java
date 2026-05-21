package com.yakupkrcl.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.InventoryLog;

@Repository
public interface InventoryLogRepository extends JpaRepository<InventoryLog, Long>{

	List<InventoryLog> findByTankIdOrderByLogTimeDesc(Long tankId);

	List<InventoryLog> findByLogTimeBetweenOrderByLogTimeDesc(LocalDateTime startDate, LocalDateTime endDate);


}

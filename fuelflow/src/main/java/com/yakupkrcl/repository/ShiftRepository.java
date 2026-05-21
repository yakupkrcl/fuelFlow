package com.yakupkrcl.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.Shift;

@Repository
public interface ShiftRepository extends JpaRepository<Shift, Long>{

	Optional<Shift> findByIsActiveTrue();

	List<Shift> findByStartTimeBetween(LocalDateTime startOfDay, LocalDateTime endOfDay);



}

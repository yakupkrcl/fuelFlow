package com.yakupkrcl.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.yakupkrcl.entity.PumpTotaller;

public interface PumpTotallerRepository extends JpaRepository<PumpTotaller, Long>{

	Optional<PumpTotaller> findByPumpId(Long pumpId);

;

}

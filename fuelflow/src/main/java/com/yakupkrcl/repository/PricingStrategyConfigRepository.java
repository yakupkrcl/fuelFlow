package com.yakupkrcl.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.PricingStrategyConfig;

@Repository
public interface PricingStrategyConfigRepository extends JpaRepository<PricingStrategyConfig, Long> {

	Optional<PricingStrategyConfig> findByIsActiveTrue();

	

}

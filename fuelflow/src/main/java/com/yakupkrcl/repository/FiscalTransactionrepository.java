package com.yakupkrcl.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.yakupkrcl.entity.FiscalTransaction;

public interface FiscalTransactionrepository extends JpaRepository<FiscalTransaction, Long>{

	Optional<FiscalTransaction> findBySaleId(Long saleId);

	List<FiscalTransaction> findByStatus(String status);

	
}

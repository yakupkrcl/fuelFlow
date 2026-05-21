package com.yakupkrcl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.Sale;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {

	List<Sale> findByShiftId(Long shiftId);

	List<Sale> findByPlateNumber(String plateNumber);

	

}

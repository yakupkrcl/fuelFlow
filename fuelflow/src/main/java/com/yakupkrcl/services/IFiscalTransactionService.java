package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoFiscalTransaction;
import com.yakupkrcl.entity.FiscalTransaction;
import com.yakupkrcl.entity.Sale;

public interface IFiscalTransactionService {

	
	public void createFiscalRecord(Sale sale);
	public void markAsCancelled(Long saleId);
	public List<DtoFiscalTransaction> findAll();
	public DtoFiscalTransaction findBySaleId(Long saleId);
	public List<DtoFiscalTransaction> findByStatus(String status);
	public DtoFiscalTransaction convertToDto(FiscalTransaction entity);
	
}

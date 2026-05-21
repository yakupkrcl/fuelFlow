package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.dto.DtoSaleIU;
import com.yakupkrcl.entity.Sale;

public interface ISaleService {

	
	public DtoSale createSale(DtoSaleIU dtoSaleIU);
	public List<DtoSale> getSalesByShiftId(Long shiftId);
	public List<DtoSale> getAllSalesByShift(Long shiftId);
	public List<DtoSale> getSalesByPlate(String plateNumber);
	public DtoSale cancelSale(Long saleId);
	public DtoSale convertToDto(Sale sale);
	
	
	
}

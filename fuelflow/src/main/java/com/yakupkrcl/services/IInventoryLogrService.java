package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.List;

import com.yakupkrcl.dto.DtoInventoryLog;
import com.yakupkrcl.dto.DtoInventoryLogIU;
import com.yakupkrcl.entity.InventoryLog;

public interface IInventoryLogrService {

	public DtoInventoryLog createLog(DtoInventoryLogIU dtoInventoryLogIU) ;
	public List<DtoInventoryLog> getLogsByTank(Long tankId);
	public List<DtoInventoryLog> getLogsByPeriod(LocalDateTime startDate, LocalDateTime endDate);
	public void deleteLog(Long id);
	public DtoInventoryLog convertToDto(InventoryLog inventoryLog);
	
}

package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoTank;
import com.yakupkrcl.dto.DtoTankIU;
import com.yakupkrcl.entity.Tank;

public interface ITankService {
	
	public DtoTank saveTank(DtoTankIU dtoTankIU);
	public List<DtoTank> getAllTanks();
	public DtoTank getTankById(Long id);
	public void deleteTank(Long id);
	public DtoTank updateLevel(Long id, Double amount);
	public DtoTank convertToDto(Tank tank);
	
}

package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoInventoryLog;
import com.yakupkrcl.dto.DtoInventoryLogIU;
import com.yakupkrcl.entity.InventoryLog;
import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.repository.InventoryLogRepository;
import com.yakupkrcl.repository.TankRepository;

import jakarta.transaction.Transactional;


@Service
public class InventoryLogService implements IInventoryLogrService {

	@Autowired
	private InventoryLogRepository inventoryLogRepository;
	
	@Autowired
	private TankRepository tankRepository;
	
	
	@Transactional
	public DtoInventoryLog createLog(DtoInventoryLogIU dtoInventoryLogIU) {
		
		Tank tank =tankRepository.findById(dtoInventoryLogIU.getTankId())
				.orElseThrow(()->new RuntimeException("Tank bulunamadı"));
		
		double currentQty = (tank.getCurrentQuantity() != null) ? tank.getCurrentQuantity() : 0.0;
		double newQuantity = currentQty + dtoInventoryLogIU.getAmount();
		
		if (newQuantity < 0) {
			throw new RuntimeException("Yeterli miktarda yakıt bulunamadı");
		}
		
		InventoryLog inventoryLog=new InventoryLog();
		BeanUtils.copyProperties(dtoInventoryLogIU, inventoryLog);
		
		inventoryLog.setUnitPrice(tank.getUnitPrice());
		inventoryLog.setRemainingStock(newQuantity);
		inventoryLog.setLogTime(LocalDateTime.now());
		inventoryLog.setTank(tank);
		
		tank.setCurrentQuantity(newQuantity);
		tankRepository.save(tank);
		
		InventoryLog savedLog = inventoryLogRepository.save(inventoryLog);
		
		return convertToDto(savedLog); 
	}
	
	
	
	public List<DtoInventoryLog> getLogsByTank(Long tankId) {
		
		List< InventoryLog> inventoryLogs=inventoryLogRepository.findByTankIdOrderByLogTimeDesc(tankId);
		List< DtoInventoryLog> dtoInventoryLogs=new ArrayList<>();

		if (!inventoryLogs.isEmpty()) {
			for (InventoryLog inventoryLog : inventoryLogs) {
				dtoInventoryLogs.add(convertToDto(inventoryLog));
			}
			
		}
		return dtoInventoryLogs;
		
	}
	
	
	public List<DtoInventoryLog> getLogsByPeriod(LocalDateTime startDate, LocalDateTime endDate){
		
		List< InventoryLog> inventoryLogs=inventoryLogRepository.findByLogTimeBetweenOrderByLogTimeDesc(startDate, endDate);
        List< DtoInventoryLog> dtoInventoryLogs=new ArrayList<>();
        
		for (InventoryLog inventoryLog : inventoryLogs) {
			DtoInventoryLog inventoryLog2=convertToDto(inventoryLog);
			
			dtoInventoryLogs.add(inventoryLog2);
		}
		
		return dtoInventoryLogs;
    }
	


	public void deleteLog(Long id) {
		
		inventoryLogRepository.deleteById(id);
		
	}
	
	
	public DtoInventoryLog convertToDto(InventoryLog inventoryLog) {
		
		DtoInventoryLog dtoInventoryLog=new DtoInventoryLog();
		BeanUtils.copyProperties(inventoryLog, dtoInventoryLog);
	
		dtoInventoryLog.setTankName(inventoryLog.getTank().getFuelName());
		
		return dtoInventoryLog;
	}



	public void createLogFromDelivery(Tank tank, Double litersDelivered) {
		// TODO Auto-generated method stub
		
	}



	
	
	
	
	
	
	
	
}
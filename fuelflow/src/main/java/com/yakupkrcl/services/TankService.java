package com.yakupkrcl.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoInventoryLog;
import com.yakupkrcl.dto.DtoPump;
import com.yakupkrcl.dto.DtoTank;
import com.yakupkrcl.dto.DtoTankDelivery;
import com.yakupkrcl.dto.DtoTankIU;
import com.yakupkrcl.entity.InventoryLog;
import com.yakupkrcl.entity.Pump;
import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.entity.TankDelivery;
import com.yakupkrcl.repository.TankRepository;

@Service
public class TankService implements ITankService{
 
	@Autowired
	private TankRepository tankRepository;
	
	public DtoTank saveTank(DtoTankIU dtoTankIU) {
		
		Tank tank=new Tank();
		BeanUtils.copyProperties(dtoTankIU, tank);
		
		if (tank.getCurrentQuantity() == null) {
	        tank.setCurrentQuantity(0.0); 
	    }
		
		tank.setActive(true);
		
		return convertToDto(tankRepository.save(tank));
	}
	
		
	public List<DtoTank> getAllTanks() {
		
		List<Tank> tank=tankRepository.findAll();
		
		if (!tank.isEmpty()) {
			List<DtoTank> dtoList = new ArrayList<>();
			for (Tank tank2 : tank) {
				dtoList.add(convertToDto(tank2));
			}
			return dtoList;
		}else {
			throw new RuntimeException("Kayıtlı Tank verisi bulunamadı!");
		}
		
	}
	
	
	public DtoTank getTankById(Long id) {
		
		Tank tank=tankRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Tank bulunamadı"));
		
		return convertToDto(tank);
	}
	
	
	public DtoTank updateTank(Long id, DtoTankIU dtoTankIU) {
		Tank tank=tankRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Tank bulunamadı"));
		
		BeanUtils.copyProperties(dtoTankIU, tank);
		
		return convertToDto(tankRepository.save(tank));
	}
	
	
	public void deleteTank(Long id) {
		
		Tank tank=tankRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Tank bulunamadı"));
		
		tankRepository.delete(tank);
	}
	
	
	public DtoTank updateLevel(Long id, Double amount) {
		
		Tank tank=tankRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Tank bulunamadı"));
		
		Double currentQty = (tank.getCurrentQuantity() != null) ? tank.getCurrentQuantity() : 0.0;
		
		Double newLevel = currentQty + amount;
	    
	    // Basit bir kontrol: Depo eksiye düşmesin
	    if (newLevel < 0) {
	        throw new RuntimeException("Yetersiz yakıt! Depo seviyesi eksiye düşemez.");
	    }
	    
	    if (newLevel > tank.getCapacity()) {
	        throw new RuntimeException("Depo kapasitesi aşıldı!");
	    }

	    tank.setCurrentQuantity(newLevel);
	    
	    // Kaydet ve DTO olarak dön
	    return convertToDto(tankRepository.save(tank));
	}
	
	
	
	public DtoTank convertToDto(Tank tank) {
		
		DtoTank dtoTank=new DtoTank();
		BeanUtils.copyProperties(tank, dtoTank, "inventoryLogs", "pumps", "tankDeliveries");
		
		dtoTank.setCurrentQuantity(tank.getCurrentQuantity() != null ? tank.getCurrentQuantity() : 0.0); 
	    dtoTank.setUnitPrice(tank.getUnitPrice());
	    
		List<DtoInventoryLog> inventoryLogs=new ArrayList<>();
		
		if (tank.getInventoryLogs() !=null) {
			
			for (InventoryLog inventoryLog : tank.getInventoryLogs()) {
				DtoInventoryLog dtoInventoryLog=new DtoInventoryLog();
				BeanUtils.copyProperties(inventoryLog, dtoInventoryLog);
				inventoryLogs.add(dtoInventoryLog);
			}
			
		}
		dtoTank.setInventoryLogs(inventoryLogs);
		
		List<DtoPump> dtoPumps=new ArrayList<>();
		
		if (tank.getPumps() !=null) {
			
			for (Pump pump : tank.getPumps()) {
				DtoPump dtoPump=new DtoPump();
				BeanUtils.copyProperties(pump, dtoPump);
				
				dtoPumps.add(dtoPump);
			}
			
		}
		dtoTank.setPumps(dtoPumps);
		
		
		
		List<DtoTankDelivery> dtoTankDeliveries=new ArrayList<>();
		
		if (tank.getTankDeliveries() !=null) {
			
			for (TankDelivery tankDelivery : tank.getTankDeliveries()) {
				DtoTankDelivery dtoTankDelivery=new DtoTankDelivery();
				BeanUtils.copyProperties(tankDelivery, dtoTankDelivery);
			
				dtoTankDeliveries.add(dtoTankDelivery);
			}
		}
		dtoTank.setTankDeliveries(dtoTankDeliveries);

	
		return dtoTank;
	}
	
	
	
	
	
	
	
	
	
	
	
}

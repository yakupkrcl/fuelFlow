package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoPump;
import com.yakupkrcl.dto.DtoPumpIU;
import com.yakupkrcl.dto.DtoPumpTotaller;
import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.entity.Pump;
import com.yakupkrcl.entity.PumpTotaller;
import com.yakupkrcl.entity.Sale;
import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.repository.PumpRepository;
import com.yakupkrcl.repository.TankRepository;

@Service
public class PumpService implements IPumpService {
	
	@Autowired
	private PumpRepository pumpRepository;
	
	@Autowired
	private TankRepository tankRepository;
	
	public DtoPump savePump(DtoPumpIU dtoPumpIU) {

	    Pump pump = new Pump();
	    BeanUtils.copyProperties(dtoPumpIU, pump);

	    Tank tank = tankRepository.findById(dtoPumpIU.getTankId())
	            .orElseThrow(() -> new RuntimeException("Tank bulunamadı"));

	    pump.setTank(tank);
	    
	    pump.setActive(true);

	    
	    PumpTotaller totaller = new PumpTotaller();
	    totaller.setTotalVolume(0.0);
	    totaller.setTotalAmount(0.0);
	    totaller.setLastReadTime(LocalDateTime.now());

	    pump.setPumpTotaller(totaller);
	    totaller.setPump(pump);

	    Pump savedPump = pumpRepository.save(pump);

	    return convertToDto(savedPump);
	}
	
	
	public List<DtoPump> getAllPumps() {
		
		List<Pump> pumps=pumpRepository.findAll();
		
		if (!pumps.isEmpty()) {
			List<DtoPump> dtoPumps=new ArrayList<>();
			for (Pump pump : pumps) {
				 DtoPump dtoPump= convertToDto(pump);
				dtoPumps.add(dtoPump);
			}
				return dtoPumps;
				
			}else {
				throw new RuntimeException("Listede Kayıtlı pompa yok");
		}
		
	
	}
	
	public DtoPump getPumpById(Long id) {
		
		Pump pump=pumpRepository.findById(id)
				.orElseThrow(()->new RuntimeException("İlgili pompa bulunamadı"));
		
		return convertToDto(pump);
	}
	
	public DtoPump updatePump(Long id, DtoPumpIU dtoPumpIU) {
		
		Pump pump=pumpRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Güncellenecek pompa bulunamadı"));

		BeanUtils.copyProperties(dtoPumpIU, pump ,"tank");
		
		Pump updatedPump = pumpRepository.save(pump);
		
		return convertToDto(updatedPump);
	}
	
	public DtoPump deletePump(Long id) {
		
		Pump pump=pumpRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Silinecek pompa bulunamadı"));

		pumpRepository.delete(pump);
		
		return convertToDto(pump);
	}
	
	public DtoPump changeStatus(Long id, boolean newStatus) {
		
		Pump pump=pumpRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Pompa bulunamadı"));

		pump.setActive(newStatus);
		
		Pump updatedPump = pumpRepository.save(pump);
		
		return convertToDto(updatedPump);
	}
	
	public DtoPump convertToDto(Pump pump) {
		
		DtoPump dtoPump=new DtoPump();
		BeanUtils.copyProperties(pump, dtoPump, "tank", "sales", "pumpTotaller");
	
		
		if (pump.getTank() != null) {
	      dtoPump.setTankId(pump.getTank().getId().toString());
	    }


		if (pump.getPumpTotaller() != null) {
	      
	        DtoPumpTotaller dtoTotaller = new DtoPumpTotaller();
	        BeanUtils.copyProperties(pump.getPumpTotaller(), dtoTotaller);
	        dtoPump.setPumpTotaller(dtoTotaller);
	    }
		
		
		List<DtoSale> dtoSales=new ArrayList<>();
		
		if (pump.getSales() !=null) {
			
			for (Sale dtoSale : pump.getSales()) {
				DtoSale dtoSale2=new DtoSale();
				BeanUtils.copyProperties(dtoSale,dtoSale2);
				dtoSales.add(dtoSale2);
			}
			
		}else {
			 new ArrayList<>();
		}
		
		dtoPump.setSales(dtoSales);
		
		
		return dtoPump;
		
	}

}

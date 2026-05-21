package com.yakupkrcl.services;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoShift;
import com.yakupkrcl.dto.DtoShiftIU;
import com.yakupkrcl.entity.Employee;
import com.yakupkrcl.entity.Shift;
import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.entity.TankDelivery;
import com.yakupkrcl.repository.EmployeeRepository;
import com.yakupkrcl.repository.ShiftRepository;
import com.yakupkrcl.repository.TankDeliveryRepository;
import com.yakupkrcl.repository.TankRepository;

import jakarta.transaction.Transactional;

@Service
public class ShiftService implements IShiftService {

	@Autowired
	private ShiftRepository shiftRepository;
	
	@Autowired
	private EmployeeRepository employeeRepository;
	
	@Autowired
    private InventoryLogService inventoryLogService;

	private TankDeliveryRepository tankDeliveryRepository;

	private TankRepository tankRepository;
	
	//Vardiya açma
	
	@Transactional
	public DtoShift openShift(DtoShiftIU dtoShiftIU) {
	   
	    Optional<Shift> activeShift = shiftRepository.findByIsActiveTrue();
	    if (activeShift.isPresent()) {
	        throw new RuntimeException("Sistemde zaten açık bir vardiya var. Önce onu kapatmalısınız!");
	    }

	    Employee employee = employeeRepository.findById(dtoShiftIU.getEmployeeId())
	            .orElseThrow(() -> new RuntimeException("Çalışan bulunamadı!"));

	    Shift shift = new Shift();
	    shift.setStartTime(LocalDateTime.now());
	    shift.setOpeningTotalizer(dtoShiftIU.getOpeningTotalizer());
	    shift.setEmployee(employee);
	    shift.setActive(true); 
	    shift.setTotalRevenue(0.0);
	    shift.setTotalSalesAmount(0.0);

	    Shift savedShift = shiftRepository.save(shift);
	    
	    return convertToDto(savedShift);
	}
	
	@Transactional
    public void receiveDelivery(Long tankId, Double litersDelivered) {
        Tank tank = tankRepository.findById(tankId)
                .orElseThrow(() -> new RuntimeException("Tank bulunamadı!"));

        if (tank.getCurrentQuantity() + litersDelivered > tank.getCapacity()) {
            throw new RuntimeException("Hata: Teslimat miktarı tank kapasitesini aşıyor! Maksimum eklenebilir: " 
                                        + (tank.getCapacity() - tank.getCurrentQuantity()));
        }


        tank.setCurrentQuantity(tank.getCurrentQuantity() + litersDelivered);
        tankRepository.save(tank);
        

        TankDelivery delivery = new TankDelivery();
        delivery.setTank(tank);
        delivery.setDeliveredVolume(litersDelivered);
        delivery.setDeliveryDate(LocalDateTime.now());
        tankDeliveryRepository.save(delivery);

        inventoryLogService.createLogFromDelivery(tank, litersDelivered);
    }

	
	
	// vardiya kapatma
	
	@Transactional
	public DtoShift closeShift(DtoShiftIU dtoShiftIU) {
		
		Shift shift =shiftRepository.findByIsActiveTrue()
				.orElseThrow(() -> new RuntimeException("Kapatılacak aktif vardiya yok!"));
		
		if (dtoShiftIU.getClosingTotalizer() == null) {
	        throw new RuntimeException("Kapanış sayaç değeri (closingTotalizer) boş gönderilemez!");
	    }
		
		shift.setClosingTotalizer(dtoShiftIU.getClosingTotalizer());
		
		Double opening = (shift.getOpeningTotalizer() != null) ? shift.getOpeningTotalizer() : 0.0;
	    Double closing = shift.getClosingTotalizer(); 

	    if (closing < opening) {
	        throw new RuntimeException("Pompa kapanış değeri (" + closing + ") açılış değerinden (" + opening + ") düşük olamaz!");
	    }
		
	
		
	    shift.setEndTime(LocalDateTime.now());
	    shift.setActive(false); 
	    
	    Shift savedShift = shiftRepository.save(shift);
		
	    return convertToDto(savedShift);
	}
	
	
	//acık vardiyayı bulma 
	
	public DtoShift getCurrentActiveShift() {

		Optional<Shift> shift = shiftRepository.findByIsActiveTrue();

	    if (shift.isPresent()) {
	        return convertToDto(shift.get());
	    }
	    
	    return null; 
	}
		

	
	//Günlük rapor
	
	public List<DtoShift> getDailyReport(LocalDate date) {
		
	    LocalDateTime startOfDay = date.atStartOfDay();
	    LocalDateTime endOfDay = date.atTime(LocalTime.MAX);
	    
	    List<Shift> shifts = shiftRepository.findByStartTimeBetween(startOfDay, endOfDay);
	    
	    List<DtoShift> dtoShiftList = new ArrayList<>();
	    
	    for (Shift shift : shifts) {

	    	DtoShift dto = convertToDto(shift);
	        
	        dtoShiftList.add(dto);
	    }
	    
	    return dtoShiftList;
	}
	
	
	//gecmiş vardıya  bilgıleri
	
	public DtoShift getShiftSummary(Long shiftId) {
		
		Shift shift=shiftRepository.findById(shiftId)
				.orElseThrow(() -> new RuntimeException("Vardiya  gecmişi bulunamadı!"));
		
		return convertToDto(shift);
		
	}
	
	
	public DtoShift convertToDto(Shift shift) {
		
		DtoShift dtoShift=new DtoShift();
		BeanUtils.copyProperties(shift, dtoShift);
		
		if (shift.getEmployee() != null) {
		    dtoShift.setEmployeeFullName(shift.getEmployee().getFirstName() + " " + shift.getEmployee().getLastName());
		}
		
		return dtoShift;
	}
	
	
}

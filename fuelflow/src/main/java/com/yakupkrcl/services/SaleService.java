package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.dto.DtoSaleIU;
import com.yakupkrcl.dto.DtoShift;
import com.yakupkrcl.entity.Employee;
import com.yakupkrcl.entity.Pump;
import com.yakupkrcl.entity.Sale;
import com.yakupkrcl.entity.Shift;
import com.yakupkrcl.repository.EmployeeRepository;
import com.yakupkrcl.repository.PumpRepository;
import com.yakupkrcl.repository.SaleRepository;
import com.yakupkrcl.repository.ShiftRepository;
import com.yakupkrcl.strategy.FuelPricingStrategy;
import com.yakupkrcl.strategy.PricingManager;

import jakarta.transaction.Transactional;

@Service
public class SaleService implements ISaleService {

	@Autowired
	private SaleRepository saleRepository;

    @Autowired
	private  ShiftService shiftService;

    @Autowired
	private PumpRepository pumpRepository;

    @Autowired
	private EmployeeRepository employeeRepository;

    @Autowired
	private ShiftRepository shiftRepository;

    @Autowired
    private PricingManager pricingManager;
    
    @Transactional 
    public DtoSale createSale(DtoSaleIU dtoSaleIU) {
    	
        DtoShift activeShiftDto = shiftService.getCurrentActiveShift();
        if (activeShiftDto == null) {
            throw new RuntimeException("Aktif vardiya bulunamadı!");
        }
        Shift currentShift = shiftRepository.findById(activeShiftDto.getId()).get();

        Pump pump = pumpRepository.findById(dtoSaleIU.getPumpId()).orElseThrow();
        Employee employee = employeeRepository.findById(dtoSaleIU.getEmployeeId()).orElseThrow();

      
        FuelPricingStrategy strategy = pricingManager.getStrategy();
        double unitPrice = strategy.calculatePrice(pump.getFuelType());
        double totalPayment = dtoSaleIU.getLitersSold() * unitPrice;

        currentShift.setTotalRevenue((currentShift.getTotalRevenue() != null ? currentShift.getTotalRevenue() : 0.0) + totalPayment);
        currentShift.setTotalSalesAmount((currentShift.getTotalSalesAmount() != null ? currentShift.getTotalSalesAmount() : 0.0) + dtoSaleIU.getLitersSold());

        Sale sale = new Sale();
        sale.setLitersSold(dtoSaleIU.getLitersSold());
        sale.setTotalPayment(totalPayment);
        sale.setPlateNumber(dtoSaleIU.getPlateNumber());
        sale.setPaymentMethod(dtoSaleIU.getPaymentMethod());
        sale.setSaleTime(LocalDateTime.now());
        sale.setUnitPriceAtSale(unitPrice);
        sale.setPump(pump);
        sale.setEmployee(employee);
        sale.setShift(currentShift); 
        sale.setIsCancelled(false);

        shiftRepository.save(currentShift); 
        Sale savedSale = saleRepository.save(sale);
        return convertToDto(savedSale);
    }
	
	
	public List<DtoSale> getSalesByShiftId(Long shiftId) {
        List<Sale> sales = saleRepository.findByShiftId(shiftId);
        List<DtoSale> dtoSales = new ArrayList<>();
        
        for (Sale sale : sales) {
            dtoSales.add(convertToDto(sale));
        }
        return dtoSales;
    }
	
	public List<DtoSale> getAllSalesByShift(Long shiftId) {
		
		List<Sale> shift=saleRepository.findByShiftId(shiftId);
        List<DtoSale> dtoSales=new ArrayList<>();
		
		if (!shift.isEmpty()) {
			
			for (Sale sale : shift) {
				DtoSale dtoSale=convertToDto(sale);
				dtoSales.add(dtoSale);
			}
		}else {
			return new ArrayList<>();
		}
		return dtoSales;
	}
	
	
	public List<DtoSale> getSalesByPlate(String plateNumber) {
		
		List<Sale> sale=saleRepository.findByPlateNumber(plateNumber);
		
		List<DtoSale> sales=new ArrayList<>();
		
		if (!sale.isEmpty()) {
			for (Sale sale2 : sale) {
				sales.add(convertToDto(sale2));
			}
			
		}else {
			throw new RuntimeException("Henüz bu  plaka adına işlem yapılmamış");
		}
		
		return sales;
	}
	
	
	@Transactional
	public DtoSale cancelSale(Long saleId) {
	    Sale sale = saleRepository.findById(saleId)
	            .orElseThrow(() -> new RuntimeException("İptal edilecek satış kaydı bulunamadı!"));

	 
	    if (Boolean.TRUE.equals(sale.getIsCancelled())) {
	        throw new RuntimeException("Bu satış zaten daha önce iptal edilmiş!");
	    }

	    // 3. Vardiya Güncelleme (Kasadan parayı düşme vakti)
	    Shift shift = sale.getShift();
	    if (shift != null) {
	        // Satış tutarını vardiya cirosundan düşüyoruz
	        double currentRevenue = shift.getTotalRevenue() != null ? shift.getTotalRevenue() : 0.0;
	        shift.setTotalRevenue(currentRevenue - sale.getTotalPayment());
	        
	        // Vardiya toplam satış litresinden de düşelim (Tam rapor için)
	        double currentSalesAmount = shift.getTotalSalesAmount() != null ? shift.getTotalSalesAmount() : 0.0;
	        shift.setTotalSalesAmount(currentSalesAmount - sale.getLitersSold());
	        
	        // Shift nesnesini güncelliyoruz
	        shiftRepository.save(shift);
	    }

	    // 4. Satışı İptal Edildi Olarak İşaretle
	    sale.setIsCancelled(true);
	    sale.setSaleTime(LocalDateTime.now()); // İptal zamanı olarak güncelleyebilirsin veya yeni bir cancelledAt alanı açabilirsin
	    
	    // 5. Kaydet ve DTO olarak dön
	    Sale cancelledSale = saleRepository.save(sale);
	    return convertToDto(cancelledSale);
	}
	
	public DtoSale convertToDto(Sale sale) {
	    DtoSale dto = new DtoSale();
	    
	    BeanUtils.copyProperties(sale, dto);
	    
	    dto.setIsCancelled(sale.getIsCancelled());
	    
	    if (sale.getEmployee() != null) {
	        String fullName = sale.getEmployee().getFirstName() + " " + sale.getEmployee().getLastName();
	        dto.setEmployeeFullName(fullName);
	    } else {
	        dto.setEmployeeFullName("Bilinmeyen Personel");
	    }
	    
	    if (sale.getPump() != null) {
	        dto.setPumpName(sale.getPump().getPumpName());
	    } else {
	        dto.setPumpName("Tanımsız Pompa");
	    }
	    
	    return dto;
	}
}

package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoPricingStrategyConfig;
import com.yakupkrcl.dto.DtoPricingStrategyConfigIU;
import com.yakupkrcl.entity.PricingStrategyConfig;
import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.repository.PricingStrategyConfigRepository;
import com.yakupkrcl.repository.TankRepository;

import jakarta.transaction.Transactional;

@Service
public class PricingStrategyConfigService implements IPricingStrategyConfigService{

	@Autowired
	private PricingStrategyConfigRepository pricingStrategyConfigRepository;
	
	@Autowired
	private TankRepository tankRepository;
	
	
	
	public DtoPricingStrategyConfig saveConfig(DtoPricingStrategyConfigIU dtoPricingStrategyConfigIU) {
		
		PricingStrategyConfig pricingStrategyConfig=new PricingStrategyConfig();
		BeanUtils.copyProperties(dtoPricingStrategyConfigIU, pricingStrategyConfig);
		
		return convertToDto(pricingStrategyConfigRepository.save(pricingStrategyConfig));
	}
	
	
	public List<DtoPricingStrategyConfig> getAllConfigs(){
		
		List<PricingStrategyConfig> pricingStrategyConfigs=pricingStrategyConfigRepository.findAll();
		
		if (!pricingStrategyConfigs.isEmpty()) {
			List<DtoPricingStrategyConfig> dtoPricingStrategyConfigs=new ArrayList<>();
			for (PricingStrategyConfig pricingStrategyConfig : pricingStrategyConfigs) {
				DtoPricingStrategyConfig dtoPricingStrategyConfig2=convertToDto(pricingStrategyConfig);
				dtoPricingStrategyConfigs.add(dtoPricingStrategyConfig2);
				
			}
			return dtoPricingStrategyConfigs;
			
		} else {
			throw new RuntimeException("Henüz bir Kampanya yok");

		}
	}
	
	
	public DtoPricingStrategyConfig getConfigById(Long id) {
		
		PricingStrategyConfig pricingStrategyConfig=pricingStrategyConfigRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Kampanya bulunamadı"));
		
		return convertToDto(pricingStrategyConfig);
	}
	
	
	public DtoPricingStrategyConfig updateConfig(Long id, DtoPricingStrategyConfigIU dtoPricingStrategyConfigIU) {
		
		PricingStrategyConfig pricingStrategyConfig=pricingStrategyConfigRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Kampanya bulunamadı"));
		
		BeanUtils.copyProperties(dtoPricingStrategyConfigIU, pricingStrategyConfig);
		
		PricingStrategyConfig dbPricingStrategyConfig=pricingStrategyConfigRepository.save(pricingStrategyConfig);
		
		return convertToDto(dbPricingStrategyConfig);
	}
	
	
	
	public void deleteConfig(Long id) {
		PricingStrategyConfig pricingStrategyConfig= pricingStrategyConfigRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Kampanya bulunamadı"));
		
		pricingStrategyConfigRepository.delete(pricingStrategyConfig);
	}
	
	
	
	
	//Aktif Stratejiyi Uygula
	@Transactional // Veritabanı tutarlılığı için önemli knk
	public Double applyActiveStrategy(Long tankId) {
	    Tank tank = tankRepository.findById(tankId)
	            .orElseThrow(() -> new RuntimeException("İlgili tank bulunamadı"));

	    PricingStrategyConfig activeStrategy = pricingStrategyConfigRepository.findByIsActiveTrue()
	            .orElse(null);

	    Double basePrice = (tank.getUnitPrice() != null) ? tank.getUnitPrice() : 0.0;
	    Double finalPrice = basePrice;

	    if (activeStrategy != null && basePrice > 0) {
	        finalPrice = basePrice + (basePrice * activeStrategy.getRate() / 100);
	    }

	    tank.setUnitPrice(finalPrice); 
	    tankRepository.save(tank);

	    return finalPrice;
	}
	
	
	//Son Fiyatı Hesapla
	public Double calculateFinalPrice(Long tankId) {
	    Tank tank = tankRepository.findById(tankId)
	            .orElseThrow(() -> new RuntimeException("İlgili tank bulunamadı"));

	    PricingStrategyConfig activeStrategy = pricingStrategyConfigRepository.findByIsActiveTrue()
	            .orElse(null);

	    Double basePrice = (tank.getUnitPrice() != null) ? tank.getUnitPrice() : 0.0; 

	    if (activeStrategy != null && basePrice > 0) {
	        return basePrice + (basePrice * activeStrategy.getRate() / 100);
	    }

	    return basePrice; 
	}
	
	//Durumu Değiştir
	public DtoPricingStrategyConfig toggleStatus(Long id, boolean isActive) {
		
		PricingStrategyConfig pricingStrategyConfig=pricingStrategyConfigRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Kampanya  bulunamadı"));
		
		if (pricingStrategyConfig !=null) {
			 pricingStrategyConfig.setActive(isActive);
		}
		
		return convertToDto(pricingStrategyConfigRepository.save(pricingStrategyConfig));
		
	}
	
	
	//Süre Kontrolü Yap
	// Zamanlanmış görevler için yerini ayıralım
	public void checkExpiration() {
	    // 1. Tüm listeyi çekiyoruz
	    List<PricingStrategyConfig> strategies = pricingStrategyConfigRepository.findAll();
	    
	    if (!strategies.isEmpty()) {
	        for (PricingStrategyConfig strategy : strategies) {
	            // 2. Kontrol: Eğer bitiş tarihi ŞU ANDAN önceyse (yani süre bittiyse)
	            if (strategy.getEndDate() != null && strategy.getEndDate().isBefore(LocalDateTime.now())) {
	                
	                // 🚩 Zaten pasifse boşuna işlem yapmayalım, sadece aktif olanları kapatalım
	                if (strategy.isActive()) {
	                    strategy.setActive(false); // Süresi dolanı kapat
	                    pricingStrategyConfigRepository.save(strategy); // 🚩 Mutlaka kaydetmeliyiz knk!
	                }
	            }
	        }
	    }
	}
	
	
	public DtoPricingStrategyConfig convertToDto(PricingStrategyConfig pricingStrategyConfig) {
		
		DtoPricingStrategyConfig dtoPricingStrategyConfig=new DtoPricingStrategyConfig();
		BeanUtils.copyProperties(pricingStrategyConfig, dtoPricingStrategyConfig);
		
		
		return dtoPricingStrategyConfig;
	}
	
	
	
	
	
}
	
	
	
	
	
	
	
	
	
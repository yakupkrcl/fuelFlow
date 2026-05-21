package com.yakupkrcl.strategy;

import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import com.yakupkrcl.strategy.impl.DefaultPricingStrategy;
import com.yakupkrcl.strategy.impl.NightPricingStrategy;

@Component 
public class PricingManager {

    @Autowired
    private DefaultPricingStrategy defaultPricingStrategy;

    @Autowired
    private NightPricingStrategy nightPricingStrategy;

    /**
     * Mevcut saate göre hangi stratejinin uygulanacağına karar verir.
     */
    public FuelPricingStrategy getStrategy() {
        int hour = LocalDateTime.now().getHour();

        // Eğer saat gece 00:00 ile 06:00 arasındaysa gece tarifesini dön
        if (hour >= 0 && hour < 6) {
            return nightPricingStrategy;
        }

        // Diğer tüm durumlarda varsayılan tarifeyi dön
        return defaultPricingStrategy;
    }
}
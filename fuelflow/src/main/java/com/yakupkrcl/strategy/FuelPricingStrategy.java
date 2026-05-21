package com.yakupkrcl.strategy;

import org.springframework.stereotype.Component;

import com.yakupkrcl.enums.FuelType;
import com.yakupkrcl.enums.StrategyType;

/**
 * Bu bizim kural kitabımız knk. 
 * Tüm fiyatlandırma sınıfları bu metodu doldurmak zorunda.
 */
@Component
public interface FuelPricingStrategy {
    
    // Stratejiye göre fiyatı hesaplayan metodumuz
    Double calculate(Double basePrice, Double rate);
    
    // Bu stratejinin hangi tipte (NIGHT, VIP vb.) olduğunu söyler
    StrategyType getStrategytype();

	double calculatePrice(FuelType fuelType);
    
}
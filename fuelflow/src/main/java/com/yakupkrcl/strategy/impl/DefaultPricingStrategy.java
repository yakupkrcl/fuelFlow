package com.yakupkrcl.strategy.impl;

import com.yakupkrcl.enums.FuelType;
import com.yakupkrcl.enums.StrategyType;
import com.yakupkrcl.strategy.FuelPricingStrategy;
import org.springframework.stereotype.Component;

@Component
public class DefaultPricingStrategy implements FuelPricingStrategy {

    @Override
    public Double calculate(Double basePrice, Double rate) {
        
        return basePrice;
    }

	@Override
	public StrategyType getStrategytype() {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public double calculatePrice(FuelType fuelType) {
		// TODO Auto-generated method stub
		return 0;
	}
}
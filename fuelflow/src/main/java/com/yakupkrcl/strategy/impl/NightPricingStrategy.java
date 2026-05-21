package com.yakupkrcl.strategy.impl;

import org.springframework.stereotype.Component;

import com.yakupkrcl.enums.FuelType;
import com.yakupkrcl.enums.StrategyType;
import com.yakupkrcl.strategy.FuelPricingStrategy;

@Component
public class NightPricingStrategy implements FuelPricingStrategy {

	@Override
	public Double calculate(Double basePrice, Double rate) {
		
		return null;
	}

	@Override
	public StrategyType getStrategytype() {

		return null;
	}

	@Override
	public double calculatePrice(FuelType fuelType) {
		// TODO Auto-generated method stub
		return 0;
	}

}

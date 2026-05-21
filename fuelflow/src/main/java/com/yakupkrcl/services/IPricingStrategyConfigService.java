package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoPricingStrategyConfig;
import com.yakupkrcl.dto.DtoPricingStrategyConfigIU;
import com.yakupkrcl.entity.PricingStrategyConfig;

public interface IPricingStrategyConfigService {

	public DtoPricingStrategyConfig saveConfig(DtoPricingStrategyConfigIU dtoPricingStrategyConfigIU);
	public List<DtoPricingStrategyConfig> getAllConfigs();
	public DtoPricingStrategyConfig getConfigById(Long id);
	public DtoPricingStrategyConfig updateConfig(Long id, DtoPricingStrategyConfigIU dtoPricingStrategyConfigIU);
	public void deleteConfig(Long id);
	public Double applyActiveStrategy(Long tankId);
	public Double calculateFinalPrice(Long tankId);
	public DtoPricingStrategyConfig toggleStatus(Long id, boolean isActive);
	public void checkExpiration();
	public DtoPricingStrategyConfig convertToDto(PricingStrategyConfig pricingStrategyConfig);
	
}

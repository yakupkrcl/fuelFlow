package com.yakupkrcl.dto;

import java.util.List;

import lombok.Data;

@Data
public class DtoTank { 
	
	private Long id;
	private String fuelName;
	private String fuelType;
	private Double capacity;
	private Double currentQuantity;
	private Double unitPrice;
    private Double criticalThreshold;
    
	private List<DtoPump> pumps; 
	private List<DtoInventoryLog> inventoryLogs; 
	private List<DtoTankDelivery> tankDeliveries; 
	
}
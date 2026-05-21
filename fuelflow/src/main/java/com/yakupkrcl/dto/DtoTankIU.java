package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoTankIU {

    private String fuelName;

    private String fuelType;

    private Double capacity;
    
    private Double currentQuantity;

    private Double unitPrice;

    private Double criticalThreshold;
}
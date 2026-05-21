package com.yakupkrcl.dto;

import java.util.List;

import lombok.Data;

@Data
public class DtoPump {
    private Long id;
    private String pumpName;
    private boolean isActive;
    private boolean isOccupied;
    private String tankId; // Tank ID yerine ismi göndermek daha şık
    
    private List<DtoSale> sales;
    
    private DtoPumpTotaller pumpTotaller;
    
}
package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoTankDelivery {
    private Long id;
    private String supplier;
    private Double deliveredVolume;
    private String invoiceNumber;
    private String tankName;
}

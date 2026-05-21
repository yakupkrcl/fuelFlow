package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoTankDeliveryIU {
    private String supplier;
    private Double deliveredVolume;
    private String invoiceNumber;
    private Long tankId;
}

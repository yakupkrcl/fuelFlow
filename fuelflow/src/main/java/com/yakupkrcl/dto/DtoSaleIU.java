package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoSaleIU {
    private Double litersSold;
    private Long pumpId;
    private Long customerId;
    private Long employeeId;
    private String paymentMethod;
    private String plateNumber;
}
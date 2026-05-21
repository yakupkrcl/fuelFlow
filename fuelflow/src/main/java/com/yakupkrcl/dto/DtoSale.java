package com.yakupkrcl.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class DtoSale {
    private Long id;
    private Double litersSold;
    private Double totalPayment;
    private String plateNumber;
    private LocalDateTime saleTime;
    private String paymentMethod;
    private String employeeFullName;
    Boolean isCancelled=false;
    private String pumpName;     

    
}

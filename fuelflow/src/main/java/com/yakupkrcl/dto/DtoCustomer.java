package com.yakupkrcl.dto;

import java.util.List;



import lombok.Data;

@Data
public class DtoCustomer {
    private Long id;
    private String plateNumber;
    private String fullName;
    private Double loyaltyPoints;
    private boolean isPremium;
    
    private List<DtoSale> sales;
    
}
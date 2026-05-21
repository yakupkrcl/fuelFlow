package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoCustomerIU {
    private String plateNumber;
    private String fullName;
    private String phoneNumber;
    private Double loyaltyPoints;
    private boolean isPremium;
}

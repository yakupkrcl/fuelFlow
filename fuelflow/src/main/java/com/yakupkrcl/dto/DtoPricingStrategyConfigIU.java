package com.yakupkrcl.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class DtoPricingStrategyConfigIU {
    private String strategyName;
    private Double rate;
    private boolean isActive;
    
    private LocalDateTime startDate; // Başlangıç Tarihi
    private LocalDateTime endDate;   // Bitiş Tarihi
    private String description;      // Açıklama
}
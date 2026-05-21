package com.yakupkrcl.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class DtoShift {
    private Long id;
    private String employeeFullName;
    private LocalDateTime startTime;
    private LocalDateTime endTime;      // EKLENDİ: Ne zaman bitti?
    private Double openingTotalizer;
    private Double closingTotalizer;    // EKLENDİ: Kaçta kapandı?
    private Double totalSalesAmount;    // EKLENDİ: Toplam kaç litre?
    private Double totalRevenue;        // EKLENDİ: Kasada ne kadar var?
    private boolean isActive;           // EKLENDİ: Hâlâ açık mı?
}

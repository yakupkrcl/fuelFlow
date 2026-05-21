package com.yakupkrcl.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.Data;

@Entity
@Data
public class FiscalTransaction {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
   
    private String transactionUuid; // UUID.randomUUID() ile setleyeceğiz
    private String status; // PENDING, SUCCESS, FAILED, CANCELLED
    private String responseMessage;
    private LocalDateTime requestTime= LocalDateTime.now();
    
    
    private String invoiceNumber; // "SEC-2026-001" gibi
    private Double totalAmount;
    private Double taxAmount;

    @OneToOne
    @JoinColumn(name = "sale_id") 
    private Sale sale;
}

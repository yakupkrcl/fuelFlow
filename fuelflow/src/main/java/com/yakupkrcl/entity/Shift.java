package com.yakupkrcl.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "shifts")  //vardıya
public class Shift {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private LocalDateTime startTime; // Vardiya Bitiş Saati
    private LocalDateTime endTime;   // Vardiya Bitiş Saati
    private Double openingTotalizer; // Vardiya başı sayaç
    private Double closingTotalizer; // Vardiya Sonu Sayaç Değeri (Aradaki fark satışı doğrular)
    private boolean isActive = true;
    
    private Double totalSalesAmount; // Vardiya boyunca yapılan toplam litre satışı.
    private Double totalRevenue= 0.0;//Kasaya girmesi gereken toplam TL (Ciro).
    
    
    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;
    
    
}
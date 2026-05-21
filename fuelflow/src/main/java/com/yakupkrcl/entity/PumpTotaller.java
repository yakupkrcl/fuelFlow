package com.yakupkrcl.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import lombok.Data;

@Entity
@Data
public class PumpTotaller {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Double totalVolume; // Pompanın ömrü boyunca bastığı toplam litre
    private Double totalAmount; // Toplam tutar
    private LocalDateTime lastReadTime;
    
    @OneToOne(mappedBy = "pumpTotaller")
    private Pump pump;
    
}

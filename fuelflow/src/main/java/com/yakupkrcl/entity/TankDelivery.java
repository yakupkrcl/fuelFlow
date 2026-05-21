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
@Table(name = "tank_deliveries")
public class TankDelivery {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String supplier;        // Tedarikçi (Örn: Tüpraş, Shell)
    private Double deliveredVolume; // Faturadaki miktar
    private String invoiceNumber;   // İrsaliye No (Resmi takip için)
    private LocalDateTime deliveryDate;
    
    @ManyToOne
    @JoinColumn(name = "tank_id")
    private Tank tank;     // Hangi tanka boşaltıldı?
}

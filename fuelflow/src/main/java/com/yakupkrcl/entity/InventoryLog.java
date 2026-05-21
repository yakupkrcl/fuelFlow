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
@Table(name = "inventory_logs")
public class InventoryLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;        // Değişim miktarı (Örn: +5000 veya -40)
    private String logType;       // GİRİŞ (Dolum), ÇIKIŞ (Satış), FİRE (Kayup)
    
    private Double remainingStock; // Bu işlemden TAM SONRA depoda ne kadar yakıt kaldı?
    
    private Double unitPrice;     // İşlem anındaki litre fiyatı
    
    private String description;   // "A-123 nolu irsaliye ile dolum" veya "Pompa-1 satışı"
    private LocalDateTime logTime= LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "tank_id")
    private Tank tank;
}

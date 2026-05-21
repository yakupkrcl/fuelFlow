package com.yakupkrcl.entity;

import java.time.LocalDateTime;
import java.util.List;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "tank")
public class Tank {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String fuelName;        // Örn: V-Power Diesel
    private String fuelType;        // Örn: MOTORIN
    private Double capacity;        // Toplam Kapasite (Litre)
    private Double currentQuantity; // Mevcut Yakıt Seviyesi (Litre)
    private Double unitPrice;       // Birim Satış Fiyatı (TL/Litre)
    
    // İşletme Özellikleri
    private Double criticalThreshold;      // Kritik Eşik (%20 altına düşünce uyarı verir)
    private LocalDateTime lastRestockDate; // En son ne zaman yakıt dolduruldu?
    private boolean isActive = true;       // Depo Kullanımda mı? (Bakım varsa false olur)

    @OneToMany(mappedBy = "tank", cascade = CascadeType.ALL)
    private List<Pump> pumps; 

    @OneToMany(mappedBy = "tank")
    private List<InventoryLog> inventoryLogs; // Yakıt girişlerini takip eder
    
    @OneToMany(mappedBy = "tank")
    private List<TankDelivery> tankDeliveries;
    
    
    
    
    
    
    
    
}

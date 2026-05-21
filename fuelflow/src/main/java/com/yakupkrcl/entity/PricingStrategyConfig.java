package com.yakupkrcl.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "PricingStrategy")
public class PricingStrategyConfig {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
	
    private String strategyName;  // Örn: "GECE_TARIFESI", "HAFTA_SONU_INDIRIMI"
    private Double rate;          // Uygulanacak oran (Örn: 1.02 veya 0.95)
    private boolean isActive;     // Şu an bu kural devrede mi?
    
    private java.time.LocalDateTime startDate; // Başlangıç Zamanı
    private java.time.LocalDateTime endDate;   // Bitiş Zamanı
    private String description;                // Kampanya Açıklaması
}

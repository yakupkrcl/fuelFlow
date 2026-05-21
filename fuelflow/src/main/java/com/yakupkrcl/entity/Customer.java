package com.yakupkrcl.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "customer")
public class Customer {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;                   // Müşteri Kayıt No
	
    private String plateNumber;           // Araç Plakası (Sistemdeki anahtar alan)
    private String fullName;              // Müşteri Adı Soyadı
    private String phoneNumber;         // İletişim
    private Double loyaltyPoints = 0.0; // Biriken Puan (TL veya Litre karşılığı)
    private boolean isPremium;          // Özel indirim tanımlı mı?
    
    @OneToMany(mappedBy = "customer")
    @JsonIgnore
    private List<Sale> sales;
}

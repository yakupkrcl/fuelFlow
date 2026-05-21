package com.yakupkrcl.entity;

import java.util.List;

import com.yakupkrcl.enums.FuelType;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name="pump")
public class Pump {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String pumpName;
    private boolean isActive;
    
    @Column(name = "is_occupied")
    private Boolean isOccupied = false;
    
    private Double totalizerReading; // Toplam Sayaç (Pompanın kurulduğundan beri verdiği toplam litre)
    private String nozzleType;       // Tabanca Tipi (İnce, Kalın vb.)
    
    @Enumerated(EnumType.STRING)
    private FuelType fuelType; 

 
    @ManyToOne
    @JoinColumn(name = "tank_id")
    private Tank tank;
    
    @OneToMany(mappedBy = "pump", cascade = CascadeType.ALL)
    private List<Sale> sales;
    
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "totaller_id")
    private PumpTotaller pumpTotaller;
    
    public FuelType getFuelType() {
        return fuelType;
    }
    
    
    
    
    
    
    
}

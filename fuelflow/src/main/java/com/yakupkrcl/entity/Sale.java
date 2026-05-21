package com.yakupkrcl.entity;

import java.time.LocalDateTime;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name="sale")  //Satış
public class Sale {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Double litersSold;       // Satılan Litre Miktarı
    private Double totalPayment;     // Toplam Ödeme Tutarı (TL)
    private LocalDateTime saleTime;  // Satışın Yapıldığı Tarih ve Saat
    
    // Pro Özellikler
    private String plateNumber;      // Araç Plakası (Takip için en önemli alan)
    private String paymentMethod;    // Ödeme Yöntemi (NAKIT, KREDI_KARTI, FILO_KART)
    private Double unitPriceAtSale;  // Satış anındaki fiyat (fiyatlar değişebilir!)
    private Double taxRate;
    Boolean isCancelled=false;// Vergi Tutarı (ÖTV+KDV toplamı)
    
    @ManyToOne
    @JoinColumn(name = "pump_id")
    private Pump pump;
    
    @ManyToOne
    @JoinColumn(name = "shift_id")
    private Shift shift;
    
    @ManyToOne
    @JoinColumn(name="customer_id")
    private Customer customer;
    
    @OneToOne
    @JoinColumn(name = "fiscal_id")
    private FiscalTransaction fiscalTransaction;
    
    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee; // Satışı kim yaptı?
}

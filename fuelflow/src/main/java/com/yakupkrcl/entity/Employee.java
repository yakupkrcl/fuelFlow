package com.yakupkrcl.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
@Table(name = "employees")
public class Employee {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String firstName;
    private String lastName;
    private String username;   // Login için lazım knk
    private String password;   // Login için şart
    private String employeeId; // Personel Sicil No / ID
    private String role;       // Görevi (POMPACI, MARKET, MUDUR, ADMIN)
    private boolean isAtWork = false ;  // Şu an vardiyada mı?
    
    @OneToMany(mappedBy = "employee")
    private List<Sale> saleEmployee; // Bu personelin yaptığı tüm satışlar
    
}
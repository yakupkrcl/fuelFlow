package com.yakupkrcl.dto;

import java.util.List;

import lombok.Data;

@Data
public class DtoEmployee {
    private Long id;
    private String firstName;
    private String lastName;
    private String username;  
    private String role;
    private boolean isAtWork;
    
    private List<DtoSale> saleEmployee;
}

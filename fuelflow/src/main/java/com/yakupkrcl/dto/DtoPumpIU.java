package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoPumpIU {
    private String pumpName;
    private String nozzleType;
    private boolean isOccupied;
    private Long tankId; // Hangi tanka bağlanacak?
}
package com.yakupkrcl.dto;

import lombok.Data;

@Data
public class DtoInventoryLogIU {
    private Double amount;
    private String logType;
    private Double unitPrice;
    private Double remainingStock;
    private String description;
    private Long tankId;
}
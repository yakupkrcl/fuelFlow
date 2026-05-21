package com.yakupkrcl.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.dto.DtoSaleIU;
import com.yakupkrcl.services.ISaleService;

@RestController
@RequestMapping("/api/sales")
public class SaleController {

    @Autowired
    private ISaleService saleService;

    
    @PostMapping("/create")
    public ResponseEntity<DtoSale> createSale(@RequestBody DtoSaleIU dtoSaleIU) {
        return new ResponseEntity<>(saleService.createSale(dtoSaleIU), HttpStatus.CREATED);
    }

    @GetMapping("/shift/{shiftId}")
    public ResponseEntity<List<DtoSale>> getSalesByShiftId(@PathVariable(name = "shiftId") Long shiftId) {
        return ResponseEntity.ok(saleService.getSalesByShiftId(shiftId));
    }

    @GetMapping("/shift/{shiftId}/details")
    public ResponseEntity<List<DtoSale>> getAllSalesByShift(@PathVariable(name = "shiftId") Long shiftId) {
        return ResponseEntity.ok(saleService.getAllSalesByShift(shiftId));
    }

    // 3. Plakaya Göre Sorgula: "Bu araba ne kadar yakıt almış?"
    @GetMapping("/plate")
    public ResponseEntity<List<DtoSale>> getSalesByPlate(@RequestParam(name = "plate") String plateNumber) {
        return ResponseEntity.ok(saleService.getSalesByPlate(plateNumber));
    }

    // 4. Satış İptal: PATCH veya PUT (Status değiştiği için PATCH de olur ama komple nesne dönüyorsan PUT da okeydir)
    @PutMapping("/cancel/{saleId}")
    public ResponseEntity<DtoSale> cancelSale(@PathVariable(name = "saleId") Long saleId) {
        return ResponseEntity.ok(saleService.cancelSale(saleId));
    }
}
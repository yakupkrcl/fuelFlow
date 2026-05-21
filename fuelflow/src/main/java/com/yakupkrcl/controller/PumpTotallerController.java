package com.yakupkrcl.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.services.IPumpTotallerService;

@RestController
@RequestMapping("/api/pump-totallers")
public class PumpTotallerController {

    @Autowired
    private IPumpTotallerService totallerService;

  
    @GetMapping("/current/{pumpId}")
    public ResponseEntity<Double> getCurrentTotalVolume(@PathVariable(name = "pumpId") Long pumpId) {
        Double totalVolume = totallerService.getCurrentTotalVolume(pumpId);
        return ResponseEntity.ok(totalVolume);
    }

    
    @PatchMapping("/update/{pumpId}")
    public ResponseEntity<Void> updateTotalizer(
            @PathVariable(name = "pumpId") Long pumpId,
            @RequestParam(name = "liters") Double litersSold,
            @RequestParam(name = "amount") Double amountSold) {
        
        totallerService.updateTotalizer(pumpId, litersSold, amountSold);
        return ResponseEntity.ok().build();
    }
}
package com.yakupkrcl.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.services.ITankDeliveryService;

@RestController
@RequestMapping("/api/tank-delivery")
public class TankDeliveryController {

    @Autowired
    private ITankDeliveryService deliveryService;

    // Tank İkmali Al: 200 OK
    // Bu metot arka planda hem tank seviyesini artırır hem de log tutar knk.
    @PostMapping("/{tankId}/receive")
    public ResponseEntity<String> receiveDelivery(
            @PathVariable(name = "tankId") Long tankId, 
            @RequestParam(name = "liters") Double litersDelivered) {
        
        deliveryService.receiveDelivery(tankId, litersDelivered);
        
        return ResponseEntity.ok(litersDelivered + " litre yakıt ikmali başarıyla kaydedildi knk.");
    }
}
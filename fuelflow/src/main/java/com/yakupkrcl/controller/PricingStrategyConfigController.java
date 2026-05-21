package com.yakupkrcl.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.dto.DtoPricingStrategyConfig;
import com.yakupkrcl.dto.DtoPricingStrategyConfigIU;
import com.yakupkrcl.services.IPricingStrategyConfigService;

@RestController
@RequestMapping("/api/pricing")
public class PricingStrategyConfigController {

    @Autowired
    private IPricingStrategyConfigService pricingService;

   
    @PostMapping("/save")
    public ResponseEntity<DtoPricingStrategyConfig> saveConfig(@RequestBody DtoPricingStrategyConfigIU dto) {
        return new ResponseEntity<>(pricingService.saveConfig(dto), HttpStatus.CREATED);
    }

    
    @GetMapping("/all")
    public ResponseEntity<List<DtoPricingStrategyConfig>> getAllConfigs() {
        return ResponseEntity.ok(pricingService.getAllConfigs());
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<DtoPricingStrategyConfig> getConfigById(@PathVariable(name = "id") Long id) {
        return ResponseEntity.ok(pricingService.getConfigById(id));
    }

   
    @PutMapping("/update/{id}")
    public ResponseEntity<DtoPricingStrategyConfig> updateConfig(@PathVariable(name = "id") Long id, 
                                                                @RequestBody DtoPricingStrategyConfigIU dto) {
        return ResponseEntity.ok(pricingService.updateConfig(id, dto));
    }

   
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteConfig(@PathVariable(name = "id") Long id) {
        pricingService.deleteConfig(id);
        return ResponseEntity.noContent().build();
    }

 

    // 6. Stratejiyi Aktif/Pasif Yap (Kısmi güncelleme olduğu için Patch en iyisidir knk)
    @PatchMapping("/toggle/{id}")
    public ResponseEntity<DtoPricingStrategyConfig> toggleStatus(@PathVariable Long id, @RequestParam boolean isActive) {
        return ResponseEntity.ok(pricingService.toggleStatus(id, isActive));
    }

    // 7. Stratejiyi Tank Üzerinde Uygula ve Yeni Fiyatı Dön
    @PostMapping("/apply/{tankId}")
    public ResponseEntity<Double> applyActiveStrategy(@PathVariable Long tankId) {
        return ResponseEntity.ok(pricingService.applyActiveStrategy(tankId));
    }

    // 8. Hesaplanan Son Fiyatı Gör (Uygulamadan sadece bakmak için)
    @GetMapping("/calculate/{tankId}")
    public ResponseEntity<Double> calculateFinalPrice(@PathVariable Long tankId) {
        return ResponseEntity.ok(pricingService.calculateFinalPrice(tankId));
    }
    
    
    
    
}
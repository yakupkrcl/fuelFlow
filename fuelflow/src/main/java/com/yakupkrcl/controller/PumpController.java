package com.yakupkrcl.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.dto.DtoPump;
import com.yakupkrcl.dto.DtoPumpIU;
import com.yakupkrcl.services.PumpService;

@RestController
@RequestMapping("/api/pumps")
public class PumpController {

    @Autowired
    private PumpService pumpService;

    
    @PostMapping("/save")
    public ResponseEntity<DtoPump> savePump(@RequestBody DtoPumpIU dtoPumpIU) {
        return new ResponseEntity<>(pumpService.savePump(dtoPumpIU), HttpStatus.CREATED);
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<DtoPump>> getAllPumps() {
        return ResponseEntity.ok(pumpService.getAllPumps());
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<DtoPump> getPumpById(@PathVariable Long id) {
        return ResponseEntity.ok(pumpService.getPumpById(id));
    }

    
    @PutMapping("/update/{id}")
    public ResponseEntity<DtoPump> updatePump(@PathVariable(name = "id") Long id, 
                                             @RequestBody DtoPumpIU dtoPumpIU) {
        return ResponseEntity.ok(pumpService.updatePump(id, dtoPumpIU));
    }

    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deletePump(@PathVariable(name = "id") Long id) {
        pumpService.deletePump(id);
        return ResponseEntity.noContent().build();
    }

    // 5. Pompa Durumu Değiştir (Aktif/Pasif/Arıza)
    @PatchMapping("/status/{id}")
    public ResponseEntity<DtoPump> changeStatus(@PathVariable(name = "id") Long id, 
                                               @RequestParam(name = "newStatus") boolean newStatus) {
        return ResponseEntity.ok(pumpService.changeStatus(id, newStatus));
    }
}
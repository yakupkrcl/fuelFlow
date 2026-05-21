package com.yakupkrcl.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.dto.DtoTank;
import com.yakupkrcl.dto.DtoTankIU;
import com.yakupkrcl.services.ITankService;

@RestController
@RequestMapping("/api/tanks")
public class TankController {

    @Autowired
    private ITankService tankService;

    @PostMapping("/save")
    public ResponseEntity<DtoTank> saveTank(@RequestBody DtoTankIU dtoTankIU) {
        return new ResponseEntity<>(tankService.saveTank(dtoTankIU), HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<DtoTank>> getAllTanks() {
        return ResponseEntity.ok(tankService.getAllTanks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DtoTank> getTankById(@PathVariable(name = "id") Long id) {
        return ResponseEntity.ok(tankService.getTankById(id));
    }

    // 4. Tank Seviyesini Güncelle (Satış veya Teslimat sonrası)
    @PatchMapping("/update-level/{id}")
    public ResponseEntity<DtoTank> updateLevel(@PathVariable(name = "id") Long id, 
                                              @RequestParam(name = "amount") Double amount) {
        return ResponseEntity.ok(tankService.updateLevel(id, amount));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteTank(@PathVariable(name = "id") Long id) {
        tankService.deleteTank(id);
        return ResponseEntity.noContent().build();
    }
}
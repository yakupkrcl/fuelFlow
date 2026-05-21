package com.yakupkrcl.controller;

import java.time.LocalDate;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yakupkrcl.dto.DtoShift;
import com.yakupkrcl.dto.DtoShiftIU;
import com.yakupkrcl.services.IShiftService;

@RestController
@RequestMapping("/api/shifts")
public class ShiftController {

    @Autowired
    private IShiftService shiftService;

   
    @PostMapping("/open")
    public ResponseEntity<DtoShift> openShift(@RequestBody DtoShiftIU dtoShiftIU) {
        return new ResponseEntity<>(shiftService.openShift(dtoShiftIU), HttpStatus.CREATED);
    }

    @PutMapping("/close")
    public ResponseEntity<DtoShift> closeShift(@RequestBody DtoShiftIU dtoShiftIU) {
        return ResponseEntity.ok(shiftService.closeShift(dtoShiftIU));
    }

    // 3. Mevcut Aktif Vardiyayı Getir
    @GetMapping("/current")
    public ResponseEntity<DtoShift> getCurrentActiveShift() {
        return ResponseEntity.ok(shiftService.getCurrentActiveShift());
    }

    // 4. Günlük Rapor: Belirli bir tarihteki tüm vardiyaları dök
    @GetMapping("/report")
    public ResponseEntity<List<DtoShift>> getDailyReport(
            @RequestParam(name = "date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(shiftService.getDailyReport(date));
    }
}
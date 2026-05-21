package com.yakupkrcl.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.yakupkrcl.dto.DtoFiscalTransaction;
import com.yakupkrcl.services.FiscalTransactionService;

@RequestMapping(path = "/api/fiscalTransaction")
@RestController
public class FiscalTransactionController {
	
	
	@Autowired
	private FiscalTransactionService fiscalTransactionService;

	
	
	@GetMapping("/all")
    public ResponseEntity<List<DtoFiscalTransaction>> getAllTransactions() {
        return ResponseEntity.ok(fiscalTransactionService.findAll());
    }

    @GetMapping("/sale/{saleId}")
    public ResponseEntity<DtoFiscalTransaction> getBySaleId(@PathVariable Long saleId) {
        return ResponseEntity.ok(fiscalTransactionService.findBySaleId(saleId));
    }

    @GetMapping("/status")
    public ResponseEntity<List<DtoFiscalTransaction>> getByStatus(@RequestParam String status) {
        return ResponseEntity.ok(fiscalTransactionService.findByStatus(status));
    }

    @PatchMapping("/cancel/{saleId}")
    public ResponseEntity<Void> markAsCancelled(@PathVariable Long saleId) {
    	fiscalTransactionService.markAsCancelled(saleId);
        return ResponseEntity.ok().build();
    }
}

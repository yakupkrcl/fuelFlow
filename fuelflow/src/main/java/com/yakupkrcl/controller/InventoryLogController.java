package com.yakupkrcl.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.yakupkrcl.dto.DtoInventoryLog;
import com.yakupkrcl.dto.DtoInventoryLogIU;
import com.yakupkrcl.services.InventoryLogService;


@RequestMapping("/api/inventory-logs")
@RestController
public class InventoryLogController {

	@Autowired
	private InventoryLogService inventoryLogService;
	
	

	
	@	PostMapping(path = "/save")
	public ResponseEntity<String> createLog(@RequestBody DtoInventoryLogIU dtoInventoryLogIU){
		
	    inventoryLogService.createLog(dtoInventoryLogIU);
		
		return new ResponseEntity<>("Günluk işlemler olusturuldu", HttpStatus.CREATED);
	}
	
	
	@GetMapping(path = "/logsByTank/{tankId}")
	public ResponseEntity<List<DtoInventoryLog>> getLogsByTank(@PathVariable Long tankId){
		return ResponseEntity.ok(inventoryLogService.getLogsByTank(tankId));
		
	}
	
	
	@GetMapping(path = "/period")
	public ResponseEntity<List<DtoInventoryLog>> getLogsByPeriod(@RequestParam LocalDateTime startDate,@RequestParam LocalDateTime endDate){
		
		return ResponseEntity.ok(inventoryLogService.getLogsByPeriod(startDate, endDate));
	}
	
	
	@DeleteMapping(path = "/delete/{id}")
	public void deleteLog(@PathVariable Long id){
		
		 inventoryLogService.deleteLog(id);
	}
	
	
	
	
	
}

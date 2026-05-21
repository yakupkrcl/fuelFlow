package com.yakupkrcl.controller;

import com.yakupkrcl.dto.DtoCustomer;
import com.yakupkrcl.dto.DtoCustomerIU;
import com.yakupkrcl.services.ICustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {
    @Autowired private ICustomerService customerService;


    @PostMapping("/save")
    public ResponseEntity<DtoCustomer> save(@RequestBody DtoCustomerIU dto) {
    	
    	return 	ResponseEntity.ok(customerService.saveCustomer(dto)); 
    	}

    
    @GetMapping(path = "/{id}")
    public ResponseEntity<DtoCustomer> getCustomerById(@PathVariable (name = "id") Long id){
    	
    	return ResponseEntity.ok( customerService.getCustomerId(id));
    }
    
    
    @GetMapping("/all")
    public ResponseEntity<List<DtoCustomer>> getAll() {
    	return ResponseEntity.ok(customerService.getAllCustomers()); 
    	
    	}

    @PutMapping("/update/{id}")
    public ResponseEntity<DtoCustomer> updateCustomer(@PathVariable Long id, @RequestBody DtoCustomerIU dtoCustomerIU) { 
    	return ResponseEntity.ok(customerService.updateCustomer(id, dtoCustomerIU)); 
    	}

    @DeleteMapping(path = "/delete/{id}")
    public DtoCustomer deleteCustomer(@PathVariable Long id) {
    	return customerService.deleteCustomer(id);
    }








}

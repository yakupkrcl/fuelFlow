package com.yakupkrcl.controller;

import com.yakupkrcl.dto.DtoEmployee;
import com.yakupkrcl.dto.DtoEmployeeIU;
import com.yakupkrcl.services.IEmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;





@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    @Autowired private IEmployeeService employeeService;

    @PostMapping("/save")
    public ResponseEntity<DtoEmployee> saveEmployee(@RequestBody  DtoEmployeeIU dtoEmployeeIU) {
        DtoEmployee savedEmployee = employeeService.saveEmployee(dtoEmployeeIU);
        return new ResponseEntity<>(savedEmployee, HttpStatus.CREATED);
    }
    
    
    @PatchMapping("/toggle-status/{id}")
    public ResponseEntity<DtoEmployee> toggleStatus(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.toggleWorkStatus(id));
    }

    @GetMapping("/at-work")
    public ResponseEntity<List<DtoEmployee>> getAtWork() {
        return ResponseEntity.ok(employeeService.getEmployeesAtWork());
    }
    
    

    @GetMapping("/get/{id}")
    public ResponseEntity<DtoEmployee> getEmployeeById(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getEmployeeId(id));
    }

    @GetMapping("/list")
    public ResponseEntity<List<DtoEmployee>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployee());
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<DtoEmployee> updateEmployee(@PathVariable Long id, 
                                                     @RequestBody DtoEmployeeIU dtoEmployeeIU) {
        return ResponseEntity.ok(employeeService.updateEmployee(id, dtoEmployeeIU));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }
    
    
    
    
}
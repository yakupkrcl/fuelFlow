package com.yakupkrcl.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoEmployee;
import com.yakupkrcl.dto.DtoEmployeeIU;
import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.entity.Employee;
import com.yakupkrcl.entity.Sale;
import com.yakupkrcl.repository.EmployeeRepository;

@Service
public class EmployeeService implements IEmployeeService{

	
	@Autowired
	private EmployeeRepository employeeRepository;

	
	public DtoEmployee saveEmployee(DtoEmployeeIU dtoEmployeeIU) {
		
		Employee employee=new Employee();
		BeanUtils.copyProperties(dtoEmployeeIU, employee);
		
		Employee dbemployee=employeeRepository.save(employee);
		
		return convertToDto(dbemployee);
		
	}
	
	
	public DtoEmployee getEmployeeId(Long id) {
		
		Employee employee=employeeRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Çalışan bulunamadı"));
		
		return convertToDto(employee);
		
	}
	
	
	
	public List<DtoEmployee> getAllEmployee(){
		
		List<Employee> employee=employeeRepository.findAll();
		
		if (employee.isEmpty()) {
		       throw new RuntimeException("Henüz çALISAN KAYDI YOK");
			
		}
		List<DtoEmployee> employeeList=new ArrayList<>();
		
		for (Employee employee2 : employee) {
			employeeList.add(convertToDto(employee2));	
			
		}
	
	     return employeeList;
		
	}
	
	
	
	public DtoEmployee updateEmployee(Long id,DtoEmployeeIU dtoEmployeeIU) {
		
		Employee employee=employeeRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Çalışan bulunamadı"));
		
		
		BeanUtils.copyProperties(dtoEmployeeIU, employee);
		
		return convertToDto(employeeRepository.save(employee));
		
	}
	
	
	public void deleteEmployee(Long id) {
		
		Employee employee=employeeRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Çalışan bulunamadı"));
		
		employeeRepository.delete(employee);
	}
	
	
	@Override
	public DtoEmployee toggleWorkStatus(Long id) {
		Employee employee = employeeRepository.findById(id)
		        .orElseThrow(() -> new RuntimeException("Personel bulunamadı!"));
		
		if (employee !=null) {
			employee.setAtWork(!employee.isAtWork());
		}
		
		Employee updatedEmployee = employeeRepository.save(employee);
		
	    return convertToDto(updatedEmployee);
	
	}


	@Override
	public List<DtoEmployee> getEmployeesAtWork() {
	
		List<Employee> employee=employeeRepository.findAllByIsAtWorkTrue();
		
		List<DtoEmployee> dtoEmployees=new ArrayList<>();
		
		if (!employee.isEmpty()) {
			
			for (Employee employee2 : employee) {
				dtoEmployees.add(convertToDto(employee2));
			}
		}
		
		
		
		return dtoEmployees;
	}
	
	
	
	public DtoEmployee convertToDto(Employee employee) {
		
		DtoEmployee dtoEmployee=new DtoEmployee();
		List<DtoSale> sales = new ArrayList<>();
		BeanUtils.copyProperties(employee, dtoEmployee, "saleEmployee");
		 
		if (employee.getSaleEmployee() != null && !employee.getSaleEmployee().isEmpty()) {
           
            for (Sale sale : employee.getSaleEmployee()) {
                DtoSale sDto = new DtoSale();
                BeanUtils.copyProperties(sale, sDto);
                sales.add(sDto);
            }
        }
	     dtoEmployee.setSaleEmployee(sales);

		
		
        return dtoEmployee;
    }




}

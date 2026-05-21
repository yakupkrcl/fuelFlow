package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoEmployee;
import com.yakupkrcl.dto.DtoEmployeeIU;
import com.yakupkrcl.entity.Employee;

public interface IEmployeeService {

	public DtoEmployee saveEmployee(DtoEmployeeIU dtoEmployeeIU);
	public DtoEmployee getEmployeeId(Long id);
	public List<DtoEmployee> getAllEmployee();
	public DtoEmployee updateEmployee(Long id,DtoEmployeeIU dtoEmployeeIU);
	public void deleteEmployee(Long id);
	public DtoEmployee convertToDto(Employee employee);
	public DtoEmployee toggleWorkStatus(Long id);
	public List<DtoEmployee> getEmployeesAtWork();
	
}

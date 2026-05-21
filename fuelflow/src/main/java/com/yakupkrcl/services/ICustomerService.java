package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoCustomer;
import com.yakupkrcl.dto.DtoCustomerIU;
import com.yakupkrcl.entity.Customer;

public interface ICustomerService {

	public DtoCustomer saveCustomer(DtoCustomerIU dtoCustomerIU);
	public DtoCustomer getCustomerId(Long id);
	public List<DtoCustomer> getAllCustomers();
	public DtoCustomer updateCustomer(Long id,DtoCustomerIU dtoCustomerIU);
	public DtoCustomer deleteCustomer(Long id);
	public DtoCustomer convertToDto(Customer customer);
	
}

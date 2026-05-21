package com.yakupkrcl.services;


import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoCustomer;
import com.yakupkrcl.dto.DtoCustomerIU;
import com.yakupkrcl.dto.DtoSale;
import com.yakupkrcl.entity.Customer;
import com.yakupkrcl.entity.Sale;
import com.yakupkrcl.repository.CustomerRepository;

@Service
public class CustomerService implements ICustomerService{
	
	@Autowired
	private CustomerRepository customerRepository;
	
	public DtoCustomer saveCustomer(DtoCustomerIU dtoCustomerIU) {
		
        customerRepository.findByPlateNumber(dtoCustomerIU.getPlateNumber())
            .ifPresent(c -> { throw new RuntimeException("Bu plaka zaten sisteme kayıtlı!"); });

        Customer customer = new Customer();
        BeanUtils.copyProperties(dtoCustomerIU, customer);
        
       if (dtoCustomerIU.getLoyaltyPoints()==null) {
		customer.setLoyaltyPoints(0.0);
	}else {
		customer.setLoyaltyPoints(dtoCustomerIU.getLoyaltyPoints());
	}
        
        Customer savedCustomer = customerRepository.save(customer);
        return convertToDto(savedCustomer);
    }
	
	
	public DtoCustomer findByPlate(String plateNumber) {
        Customer customer = customerRepository.findByPlateNumber(plateNumber)
                .orElseThrow(() -> new RuntimeException("Bu plakaya ait müşteri kaydı bulunamadı."));
        return convertToDto(customer);
    }
	
	
	public DtoCustomer getCustomerId(Long id) {
		
		Customer customer =customerRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Müşteri kaydı bulunamadı"));
		
		return convertToDto(customer);
		
	}
	
	public List<DtoCustomer> getAllCustomers() {
	    List<Customer> customerList = customerRepository.findAll();

	    List<DtoCustomer> dtoCustomers = new ArrayList<>();

	    for (Customer customer : customerList) {
	        DtoCustomer dtoCustomer = new DtoCustomer();
	        
	        BeanUtils.copyProperties(customer, dtoCustomer, "sales");
	        
	        dtoCustomers.add(dtoCustomer);
	    }

	    return dtoCustomers;
	}
	 
	
	public DtoCustomer updateCustomer(Long id,DtoCustomerIU dtoCustomerIU) {
		
		Customer customer=customerRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Güncellemek istediğiniz müşteri kaydı bulunamadı"));
		
		BeanUtils.copyProperties(dtoCustomerIU, customer);
		
		if (dtoCustomerIU.getLoyaltyPoints() == null) {
		    customer.setLoyaltyPoints(0.0);
		} else {
		    customer.setLoyaltyPoints(dtoCustomerIU.getLoyaltyPoints());
		}
		return convertToDto(customerRepository.save(customer));
		
	}
	
	
	public DtoCustomer deleteCustomer(Long id) {
		
		Customer customer=customerRepository.findById(id)
				.orElseThrow(()->new RuntimeException("Silmek istediğiniz müşteri kaydı bulunamadı"));

		customerRepository.delete(customer);
		
		return convertToDto(customer);
		
	   
	}
	
	


	public DtoCustomer convertToDto(Customer customer) {
	    DtoCustomer dto = new DtoCustomer();
	    
	    BeanUtils.copyProperties(customer, dto,"sales"); 
	    
	   List<DtoSale> sales=new ArrayList<>();
	    
	    if (customer.getSales() != null && !customer.getSales().isEmpty()) {
			
			for (Sale sale : customer.getSales()) {
				DtoSale dtoSale=new DtoSale();
				BeanUtils.copyProperties(sale, dtoSale);
				
				sales.add(dtoSale);
			}
			
			
		}

      dto.setSales(sales);
	    return dto;
	}
	
}

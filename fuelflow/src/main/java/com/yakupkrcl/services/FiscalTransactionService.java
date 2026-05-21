package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.dto.DtoFiscalTransaction;
import com.yakupkrcl.entity.FiscalTransaction;
import com.yakupkrcl.entity.Sale;
import com.yakupkrcl.repository.FiscalTransactionrepository;

import jakarta.transaction.Transactional;

@Service
public class FiscalTransactionService implements IFiscalTransactionService {

    @Autowired
    private FiscalTransactionrepository fiscalTransactionrepository;

    @Transactional
    public void createFiscalRecord(Sale sale) {
        FiscalTransaction transaction = new FiscalTransaction();
        
        transaction.setTransactionUuid(UUID.randomUUID().toString());
        transaction.setStatus("SUCCESS"); 
        transaction.setResponseMessage("İşlem Başarıyla Kaydedildi");
        transaction.setRequestTime(LocalDateTime.now());
        
        transaction.setTotalAmount(sale.getTotalPayment());
        transaction.setTaxAmount(sale.getTotalPayment() * 0.20);
        transaction.setInvoiceNumber("SEC-" + System.currentTimeMillis() % 100000);
        
        transaction.setSale(sale);

        fiscalTransactionrepository.save(transaction);
    }

    @Transactional
    public void markAsCancelled(Long saleId) {
    	
        FiscalTransaction transaction = fiscalTransactionrepository.findBySaleId(saleId)
                .orElseThrow(() -> new RuntimeException("İptal denemesi başarısız: " + saleId + " nolu satışa ait mali kayıt bulunamadı!"));
        
        transaction.setStatus("CANCELLED");
        transaction.setResponseMessage("Satış iptal edildi.");
        
        fiscalTransactionrepository.save(transaction);
    }
    
    
    public List<DtoFiscalTransaction> findAll() {
        List<FiscalTransaction> transactions = fiscalTransactionrepository.findAll();
        
        return transactions.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public DtoFiscalTransaction findBySaleId(Long saleId) {
        return fiscalTransactionrepository.findBySaleId(saleId)
                .map(this::convertToDto)
                .orElseThrow(() -> new RuntimeException("Bu satışa ait mali kayıt bulunamadı! ID: " + saleId)); // Yoksa hatayı patlat
    }
    
    

    public List<DtoFiscalTransaction> findByStatus(String status) {
        List<FiscalTransaction> transactions = fiscalTransactionrepository.findByStatus(status);
        return transactions.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public DtoFiscalTransaction convertToDto(FiscalTransaction entity) {
        DtoFiscalTransaction dto = new DtoFiscalTransaction();
        BeanUtils.copyProperties(entity, dto);
        
      
        return dto;
    }
    
    
    
    
    
    
}

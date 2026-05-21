package com.yakupkrcl.services;

import java.time.LocalDateTime;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.yakupkrcl.entity.Pump;
import com.yakupkrcl.entity.PumpTotaller;
import com.yakupkrcl.repository.PumpRepository;
import com.yakupkrcl.repository.PumpTotallerRepository;

@Service
public class PumpTotallerService implements IPumpTotallerService {

    @Autowired
    private PumpTotallerRepository totallerRepository;

    @Autowired
    private PumpRepository pumpRepository;

    @Override
    public Double getCurrentTotalVolume(Long pumpId) {
     
        Optional<PumpTotaller> totallerOpt = totallerRepository.findByPumpId(pumpId);
        
        if (totallerOpt.isPresent()) {
            PumpTotaller totaller = totallerOpt.get();
            return totaller.getTotalVolume() != null ? totaller.getTotalVolume() : 0.0;
        }
        
        return 0.0; 
    }

    @Override
    @Transactional
    public void updateTotalizer(Long pumpId, Double litersSold, Double amountSold) {
        Pump pump = pumpRepository.findById(pumpId)
                .orElseThrow(() -> new RuntimeException("Pompa bulunamadı!"));

        PumpTotaller totaller = pump.getPumpTotaller();
        
        if (totaller == null) {
            totaller = new PumpTotaller();
            totaller.setTotalVolume(0.0);
            totaller.setTotalAmount(0.0);
            totaller.setPump(pump);
            pump.setPumpTotaller(totaller);
        }

        // Değerleri klasik yöntemle setliyoruz
        Double currentVol = totaller.getTotalVolume() != null ? totaller.getTotalVolume() : 0.0;
        Double currentAmt = totaller.getTotalAmount() != null ? totaller.getTotalAmount() : 0.0;

        totaller.setTotalVolume(currentVol + litersSold);
        totaller.setTotalAmount(currentAmt + amountSold);
        totaller.setLastReadTime(LocalDateTime.now());

        totallerRepository.save(totaller);
    }
}
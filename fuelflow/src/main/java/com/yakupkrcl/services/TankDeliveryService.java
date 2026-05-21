package com.yakupkrcl.services;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.yakupkrcl.entity.Tank;
import com.yakupkrcl.entity.TankDelivery;
import com.yakupkrcl.repository.TankDeliveryRepository;
import com.yakupkrcl.repository.TankRepository;

import jakarta.transaction.Transactional;

@Service
public class TankDeliveryService implements ITankDeliveryService {

    @Autowired
    private TankDeliveryRepository tankDeliveryRepository;

    @Autowired
    private TankRepository tankRepository;

    @Transactional
    public void receiveDelivery(Long tankId, Double litersDelivered) {
        // 1. Tankı bul
        Tank tank = tankRepository.findById(tankId)
                .orElseThrow(() -> new RuntimeException("Tank bulunamadı!"));

        // 2. Tank seviyesini güncelle
        tank.setCurrentQuantity(tank.getCurrentQuantity() + litersDelivered);
        
        // 3. Teslimat kaydını oluştur
        TankDelivery delivery = new TankDelivery();
        delivery.setTank(tank);
        delivery.setDeliveredVolume(litersDelivered);
        delivery.setDeliveryDate(LocalDateTime.now());

        tankRepository.save(tank);
        tankDeliveryRepository.save(delivery);
    }
}

package com.yakupkrcl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.Pump;

@Repository
public interface PumpRepository extends JpaRepository<Pump, Long> {



}

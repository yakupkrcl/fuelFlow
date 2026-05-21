package com.yakupkrcl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yakupkrcl.entity.Tank;

@Repository
public interface TankRepository extends JpaRepository<Tank, Long> {

}

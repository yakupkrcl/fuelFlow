package com.yakupkrcl.fuelflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan(basePackages = "com.yakupkrcl") 
@EnableJpaRepositories(basePackages = "com.yakupkrcl")
@ComponentScan(basePackages = "com.yakupkrcl")
public class FuelflowApplication {

	public static void main(String[] args) {
		SpringApplication.run(FuelflowApplication.class, args);
	}

}

package com.yakupkrcl.services;

public interface IPumpTotallerService {

	public void updateTotalizer(Long pumpId, Double litersSold, Double amountSold);
	 public Double getCurrentTotalVolume(Long pumpId);
}

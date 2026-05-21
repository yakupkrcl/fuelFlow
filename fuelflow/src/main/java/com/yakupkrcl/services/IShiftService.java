package com.yakupkrcl.services;

import java.time.LocalDate;
import java.util.List;

import com.yakupkrcl.dto.DtoShift;
import com.yakupkrcl.dto.DtoShiftIU;
import com.yakupkrcl.entity.Shift;

public interface IShiftService {

	public DtoShift openShift(DtoShiftIU dtoShiftIU);
	public DtoShift closeShift(DtoShiftIU dtoShiftIU);
	public DtoShift getCurrentActiveShift();
	public List<DtoShift> getDailyReport(LocalDate date);
	public DtoShift convertToDto(Shift shift);
	
}

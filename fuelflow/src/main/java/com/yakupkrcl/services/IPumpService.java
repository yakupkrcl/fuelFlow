package com.yakupkrcl.services;

import java.util.List;

import com.yakupkrcl.dto.DtoPump;
import com.yakupkrcl.dto.DtoPumpIU;
import com.yakupkrcl.entity.Pump;

public interface IPumpService {

	public List<DtoPump> getAllPumps();
	public DtoPump getPumpById(Long id);
	public DtoPump updatePump(Long id, DtoPumpIU dtoPumpIU);
	public DtoPump deletePump(Long id);
	public DtoPump changeStatus(Long id, boolean newStatus);
	public DtoPump convertToDto(Pump pump);
	
}

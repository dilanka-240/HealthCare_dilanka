package app.thivanka.healthcare.services;

import app.thivanka.healthcare.dto.PatientDTO;

import java.util.List;

public interface PatientService{
	PatientDTO createPatient(PatientDTO patientDto);
	List<PatientDTO> getAllPatients();
	void deletePatient(Long no);
}

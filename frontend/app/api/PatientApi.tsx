import { request } from './client';
import { Patient, PatientInfo } from '../types';

export const createPatient = (patient: Patient) =>
  request<Patient>('/patient/create', {
    method: 'POST',
    body: JSON.stringify(patient),
  });

export const getPatientInfo = (no: string | number) =>
  request<PatientInfo>(`/patient/info/${no}`);

export const getPatients = () => request<Patient[]>('/patient/list');

export const deletePatient = (no: string | number) =>
  request<number>(`/patient/${no}/delete`, { method: 'DELETE' });

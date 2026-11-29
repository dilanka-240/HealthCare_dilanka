import { request } from './client';
import { Treatment } from '../types';

export const addTreatmentApi = (no: string | number, treat: Treatment) =>
  request<Treatment>(`/patient/${no}/treat`, {
    method: 'POST',
    body: JSON.stringify({ ...treat, no: Number(no) }),
  });

export const updateTreatmentApi = (
  no: string | number,
  treatId: string | number,
  treat: Treatment,
) =>
  request<Treatment>(`/patient/${no}/treat/${treatId}/update`, {
    method: 'PUT',
    body: JSON.stringify({
      treatId: Number(treatId),
      no: Number(no),
      treat_details: treat.treat_details,
    }),
  });

export const deleteTreatmentApi = (no: string | number, treatId: string | number) =>
  request<number>(`/patient/${no}/treat/${treatId}/delete`, { method: 'DELETE' });

import { request } from './client';
import { Investigation } from '../types';

export const addInvestigation = (no: string | number, inv: Investigation) =>
  request<Investigation>(`/patient/${no}/inv`, {
    method: 'POST',
    body: JSON.stringify({ ...inv, no: Number(no) }),
  });

export const updateInvestigation = (
  no: string | number,
  invId: string | number,
  inv: Investigation,
) =>
  request<Investigation>(`/patient/${no}/inv/${invId}/update`, {
    method: 'PUT',
    body: JSON.stringify({
      no: Number(no),
      inv_id: Number(invId),
      inv_details: inv.inv_details,
    }),
  });

export const deleteInvestigation = (no: string | number, invId: string | number) =>
  request<number>(`/patient/${no}/inv/${invId}/delete`, { method: 'DELETE' });

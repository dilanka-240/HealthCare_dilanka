import { request } from './client';
import { Examination } from '../types';

export const addExamination = (no: string | number, exam: Examination) =>
  request<Examination>(`/patient/${no}/exam`, {
    method: 'POST',
    body: JSON.stringify({ ...exam, no: Number(no) }),
  });

export const updateExamination = (
  no: string | number,
  examId: string | number,
  exam: Examination,
) =>
  request<Examination>(`/patient/${no}/exam/${examId}/update`, {
    method: 'PUT',
    body: JSON.stringify({
      ...exam,
      exam_id: Number(examId),
      no: Number(no),
    }),
  });

export const deleteExamination = (no: string | number, examId: string | number) =>
  request<number>(`/patient/${no}/exam/${examId}/delete`, { method: 'DELETE' });

import { request } from './client';
import { LoginResult } from '../types';

export const login = (id: string | number, password: string) =>
  request<LoginResult>('/doctor/login', {
    method: 'POST',
    body: JSON.stringify({ id: Number(id), password }),
  });

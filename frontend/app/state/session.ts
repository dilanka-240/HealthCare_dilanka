export const session: { doctorId: string; doctorName: string } = {
  doctorId: 'DR-1001',
  doctorName: 'Dr. Nuwan Perera',
};

export function setSession(id: string | number, name?: string) {
  session.doctorId = String(id);
  if (name) session.doctorName = name;
}

export function clearSession() {
  session.doctorId = '';
  session.doctorName = '';
}

export const Routes = {
  Login: 'Login',
  Home: 'Home',
  PatientSearch: 'PatientSearch',
  PatientInfo: 'PatientInfo',
  CreatePatient: 'CreatePatient',
  PatientList: 'PatientList',
  AddExamination: 'AddExamination',
  UpdateExamination: 'UpdateExamination',
  AddTreatment: 'AddTreatment',
  UpdateTreatment: 'UpdateTreatment',
  AddInvestigation: 'AddInvestigation',
  UpdateInvestigation: 'UpdateInvestigation',
  Profile: 'Profile',
  RecordSaved: 'RecordSaved',
} as const;

export type RouteName = (typeof Routes)[keyof typeof Routes];

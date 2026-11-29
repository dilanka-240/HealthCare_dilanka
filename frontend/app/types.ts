export type Patient = {
  no?: number | string;
  name: string;
  birthday?: string;
  sex?: string;
  allergies?: string;
  occupation?: string;
};

export type Examination = {
  examId?: number;
  exam_id?: number;
  no?: number;
  exam_date?: string;
  bp?: number | string;
  hp?: number | string;
  wi?: number | string;
  temp?: number | string;
};

export type Treatment = {
  treatId?: number;
  treat_id?: number;
  no?: number;
  treat_date?: string;
  treat_details?: string;
};

export type Investigation = {
  invId?: number;
  inv_id?: number;
  no?: number;
  inv_date?: string;
  inv_details?: string;
  results?: string;
};

export type PatientInfo = Patient & {
  no?: number | string;
  examination?: Examination[];
  treatment?: Treatment[];
  investigation?: Investigation[];
};

export type LoginResult = {
  id?: number;
  name?: string;
  password?: string;
  accessToken?: string;
  refreshToken?: string;
};

export interface Teacher {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  salary?: number;
  teacherRank?: string;
}

export interface CreateTeacherRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  subject: string;
  salary?: number;
}

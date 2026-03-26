export interface Student {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  age: number;
  major: string;
  gpa?: number;
  year: number;
  status?: string;
}

export interface CreateStudentRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  age: number;
  major: string;
  year: number;
}

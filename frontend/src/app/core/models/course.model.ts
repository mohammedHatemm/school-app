export interface Course {
  id?: number;
  name: string;
  code: string;
  description?: string;
  credits: number;
  teacherId?: number;
  teacherName?: string;
}

export interface CreateCourseRequest {
  name: string;
  code: string;
  description?: string;
  credits: number;
  teacherId?: number;
}

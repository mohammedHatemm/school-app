import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Student, CreateStudentRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private endpoint = '/students';

  constructor(private api: ApiService) {}

  getAll(): Observable<Student[]> {
    return this.api.get<Student[]>(this.endpoint);
  }

  getById(id: number): Observable<Student> {
    return this.api.get<Student>(`${this.endpoint}/${id}`);
  }

  create(student: CreateStudentRequest): Observable<Student> {
    return this.api.post<Student>(this.endpoint, student);
  }

  update(id: number, student: CreateStudentRequest): Observable<Student> {
    return this.api.put<Student>(`${this.endpoint}/${id}`, student);
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}

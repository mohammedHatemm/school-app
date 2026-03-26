import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Course, CreateCourseRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private endpoint = '/courses';

  constructor(private api: ApiService) {}

  getAll(): Observable<Course[]> {
    return this.api.get<Course[]>(this.endpoint);
  }

  getById(id: number): Observable<Course> {
    return this.api.get<Course>(`${this.endpoint}/${id}`);
  }

  create(course: CreateCourseRequest): Observable<Course> {
    return this.api.post<Course>(this.endpoint, course);
  }

  update(id: number, course: CreateCourseRequest): Observable<Course> {
    return this.api.put<Course>(`${this.endpoint}/${id}`, course);
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}

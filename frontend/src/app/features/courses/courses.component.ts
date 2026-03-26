import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, TeacherService } from '../../core/services';
import { Course, CreateCourseRequest, Teacher } from '../../core/models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">المواد الدراسية</h1>
          <p class="text-gray-500">إدارة المواد والمقررات</p>
        </div>
        <button (click)="openModal()" 
                class="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center gap-2 font-medium shadow-md">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          إضافة مادة جديدة
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (course of courses; track course.id) {
          <div class="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div class="h-2 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded">{{ course.code }}</span>
                  <h3 class="font-semibold text-gray-800 mt-2 text-lg">{{ course.name }}</h3>
                </div>
                <div class="flex gap-1">
                  <button (click)="edit(course)" class="p-2 text-gray-400 hover:text-blue-600 rounded-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                  </button>
                  <button (click)="deleteCourse(course)" class="p-2 text-gray-400 hover:text-red-600 rounded-lg">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </div>
              @if (course.description) {
                <p class="text-sm text-gray-600 mb-4">{{ course.description }}</p>
              }
              <div class="text-sm">
                <div class="flex justify-between py-2 border-t">
                  <span class="text-gray-500">الساعات</span>
                  <span class="font-medium">{{ course.credits }}</span>
                </div>
              </div>
            </div>
          </div>
        } @empty {
          <div class="col-span-full text-center py-12 text-gray-500">
            <p class="text-lg mb-2">لا يوجد مواد دراسية حالياً</p>
          </div>
        }
      </div>

      @if (showModal) {
        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
            <div class="p-6 border-b flex items-center justify-between">
              <h2 class="text-xl font-semibold">{{ editingCourse ? 'تعديل مادة' : 'إضافة مادة جديدة' }}</h2>
              <button (click)="closeModal()" class="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div class="p-6 space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">اسم المادة *</label>
                  <input type="text" [(ngModel)]="formData.name" class="w-full px-3 py-2 border rounded-lg">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">رمز المادة *</label>
                  <input type="text" [(ngModel)]="formData.code" class="w-full px-3 py-2 border rounded-lg">
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
                <textarea [(ngModel)]="formData.description" rows="3" class="w-full px-3 py-2 border rounded-lg"></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">الساعات المعتمدة *</label>
                <input type="number" [(ngModel)]="formData.credits" min="1" class="w-full px-3 py-2 border rounded-lg">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">المعلم</label>
                <select [(ngModel)]="formData.teacherId" class="w-full px-3 py-2 border rounded-lg">
                  <option [ngValue]="undefined">-- اختر معلم --</option>
                  @for (teacher of teachers; track teacher.id) {
                    <option [ngValue]="teacher.id">{{ teacher.name }}</option>
                  }
                </select>
              </div>
              @if (errorMessage) {
                <div class="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{{ errorMessage }}</div>
              }
              <div class="flex gap-3 pt-4">
                <button (click)="save()" class="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
                  {{ editingCourse ? 'تحديث' : 'حفظ' }}
                </button>
                <button (click)="closeModal()" class="flex-1 border py-2 rounded-lg hover:bg-gray-50">إلغاء</button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  teachers: Teacher[] = [];
  showModal = false;
  editingCourse: Course | null = null;
  formData: CreateCourseRequest = this.getEmptyForm();
  errorMessage = '';

  constructor(private courseService: CourseService, private teacherService: TeacherService) {}

  ngOnInit() {
    this.loadCourses();
    this.loadTeachers();
  }

  loadCourses() {
    this.courseService.getAll().subscribe({
      next: (courses) => this.courses = courses || [],
      error: (err) => console.error(err)
    });
  }

  loadTeachers() {
    this.teacherService.getAll().subscribe({
      next: (teachers) => this.teachers = teachers || [],
      error: (err) => console.error(err)
    });
  }

  openModal() {
    this.editingCourse = null;
    this.formData = this.getEmptyForm();
    this.errorMessage = '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingCourse = null;
  }

  edit(course: Course) {
    this.editingCourse = course;
    this.formData = { name: course.name, code: course.code, description: course.description, credits: course.credits, teacherId: course.teacherId };
    this.showModal = true;
  }

  save() {
    if (!this.formData.name || !this.formData.code || !this.formData.credits) {
      this.errorMessage = 'يرجى ملء جميع الحقول المطلوبة';
      return;
    }

    const op = this.editingCourse
      ? this.courseService.update(this.editingCourse.id!, this.formData)
      : this.courseService.create(this.formData);

    op.subscribe({
      next: () => { this.loadCourses(); this.closeModal(); },
      error: (err) => this.errorMessage = err.error?.message || 'حدث خطأ'
    });
  }

  deleteCourse(course: Course) {
    if (confirm(`هل أنت متأكد من حذف ${course.name}؟`)) {
      this.courseService.delete(course.id!).subscribe({ next: () => this.loadCourses() });
    }
  }

  private getEmptyForm(): CreateCourseRequest {
    return { name: '', code: '', description: '', credits: 3 };
  }
}

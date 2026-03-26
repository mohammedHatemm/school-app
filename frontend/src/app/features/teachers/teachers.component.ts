import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherService } from '../../core/services';
import { Teacher, CreateTeacherRequest } from '../../core/models';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">المعلمين</h1>
          <p class="text-gray-500">إدارة بيانات المعلمين</p>
        </div>
        <button (click)="openModal()" 
                class="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2 font-medium shadow-md">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          إضافة معلم جديد
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (teacher of teachers; track teacher.id) {
          <div class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div class="flex items-start justify-between mb-4">
              <div class="flex items-center gap-4">
                <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl font-bold">
                  {{ teacher.name.charAt(0) }}
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800">{{ teacher.name }}</h3>
                  <p class="text-sm text-gray-500">{{ teacher.subject }}</p>
                </div>
              </div>
              <div class="flex gap-1">
                <button (click)="edit(teacher)" class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                  </svg>
                </button>
                <button (click)="deleteTeacher(teacher)" class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="space-y-2 text-sm text-gray-600">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                {{ teacher.email }}
              </div>
              @if (teacher.phone) {
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  {{ teacher.phone }}
                </div>
              }
              @if (teacher.teacherRank) {
                <span class="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs rounded">{{ teacher.teacherRank }}</span>
              }
            </div>
          </div>
        } @empty {
          <div class="col-span-full text-center py-12 text-gray-500">
            <p class="text-lg mb-2">لا يوجد معلمين حالياً</p>
          </div>
        }
      </div>

      @if (showModal) {
        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
            <div class="p-6 border-b flex items-center justify-between">
              <h2 class="text-xl font-semibold">{{ editingTeacher ? 'تعديل معلم' : 'إضافة معلم جديد' }}</h2>
              <button (click)="closeModal()" class="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div class="p-6 space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">الاسم *</label>
                <input type="text" [(ngModel)]="formData.name" class="w-full px-3 py-2 border rounded-lg">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني *</label>
                <input type="email" [(ngModel)]="formData.email" class="w-full px-3 py-2 border rounded-lg">
              </div>
              @if (!editingTeacher) {
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">كلمة المرور *</label>
                  <input type="password" [(ngModel)]="formData.password" class="w-full px-3 py-2 border rounded-lg">
                </div>
              }
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">التخصص *</label>
                <input type="text" [(ngModel)]="formData.subject" class="w-full px-3 py-2 border rounded-lg">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                <input type="text" [(ngModel)]="formData.phone" class="w-full px-3 py-2 border rounded-lg">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">الراتب</label>
                <input type="number" [(ngModel)]="formData.salary" class="w-full px-3 py-2 border rounded-lg">
              </div>
              @if (errorMessage) {
                <div class="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{{ errorMessage }}</div>
              }
              <div class="flex gap-3 pt-4">
                <button (click)="save()" class="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                  {{ editingTeacher ? 'تحديث' : 'حفظ' }}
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
export class TeachersComponent implements OnInit {
  teachers: Teacher[] = [];
  showModal = false;
  editingTeacher: Teacher | null = null;
  formData: CreateTeacherRequest = this.getEmptyForm();
  errorMessage = '';

  constructor(private teacherService: TeacherService) {}

  ngOnInit() { this.loadTeachers(); }

  loadTeachers() {
    this.teacherService.getAll().subscribe({
      next: (teachers) => this.teachers = teachers || [],
      error: (err) => console.error(err)
    });
  }

  openModal() {
    this.editingTeacher = null;
    this.formData = this.getEmptyForm();
    this.errorMessage = '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingTeacher = null;
  }

  edit(teacher: Teacher) {
    this.editingTeacher = teacher;
    this.formData = { name: teacher.name, email: teacher.email, password: '', phone: teacher.phone || '', subject: teacher.subject, salary: teacher.salary };
    this.showModal = true;
  }

  save() {
    if (!this.formData.name || !this.formData.email || !this.formData.subject) {
      this.errorMessage = 'يرجى ملء جميع الحقول المطلوبة';
      return;
    }
    if (!this.editingTeacher && (!this.formData.password || this.formData.password.length < 6)) {
      this.errorMessage = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
      return;
    }

    const request = { ...this.formData };
    if (this.editingTeacher && !request.password) request.password = 'unchanged123';

    const op = this.editingTeacher
      ? this.teacherService.update(this.editingTeacher.id!, request)
      : this.teacherService.create(request);

    op.subscribe({
      next: () => { this.loadTeachers(); this.closeModal(); },
      error: (err) => this.errorMessage = err.error?.message || 'حدث خطأ'
    });
  }

  deleteTeacher(teacher: Teacher) {
    if (confirm(`هل أنت متأكد من حذف ${teacher.name}؟`)) {
      this.teacherService.delete(teacher.id!).subscribe({ next: () => this.loadTeachers() });
    }
  }

  private getEmptyForm(): CreateTeacherRequest {
    return { name: '', email: '', password: '', phone: '', subject: '', salary: 0 };
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../core/services';
import { Student, CreateStudentRequest } from '../../core/models';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <!-- Page Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">الطلاب</h1>
          <p class="text-gray-500">إدارة بيانات الطلاب</p>
        </div>
        <button (click)="openModal()" 
                class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium shadow-md">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          إضافة طالب جديد
        </button>
      </div>

      <!-- Students Table -->
      <div class="bg-white rounded-xl shadow-sm overflow-hidden">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">#</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الاسم</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">البريد</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التخصص</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">السنة</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العمر</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراءات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            @for (student of students; track student.id) {
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">{{ student.id }}</td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                      {{ student.name.charAt(0) }}
                    </div>
                    <span class="font-medium">{{ student.name }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 text-sm text-gray-500">{{ student.email }}</td>
                <td class="px-6 py-4 text-sm text-gray-500">{{ student.major }}</td>
                <td class="px-6 py-4 text-sm text-gray-500">{{ student.year }}</td>
                <td class="px-6 py-4 text-sm text-gray-500">{{ student.age }}</td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-xs rounded-full"
                        [class]="student.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'">
                    {{ student.status === 'ACTIVE' ? 'نشط' : student.status }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button (click)="edit(student)" class="text-blue-600 hover:text-blue-800 p-1">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                    </button>
                    <button (click)="deleteStudent(student)" class="text-red-600 hover:text-red-800 p-1">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="8" class="px-6 py-12 text-center text-gray-500">
                  <p class="text-lg mb-2">لا يوجد طلاب حالياً</p>
                  <p class="text-sm">اضغط على زر "إضافة طالب جديد" لإضافة أول طالب</p>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <!-- Modal -->
      @if (showModal) {
        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
            <div class="p-6 border-b flex items-center justify-between">
              <h2 class="text-xl font-semibold">{{ editingStudent ? 'تعديل طالب' : 'إضافة طالب جديد' }}</h2>
              <button (click)="closeModal()" class="text-gray-400 hover:text-gray-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="p-6 space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">الاسم *</label>
                <input type="text" [(ngModel)]="formData.name"
                       class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="أدخل اسم الطالب">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني *</label>
                <input type="email" [(ngModel)]="formData.email"
                       class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="example@email.com">
              </div>
              @if (!editingStudent) {
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">كلمة المرور *</label>
                  <input type="password" [(ngModel)]="formData.password"
                         class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                         placeholder="6 أحرف على الأقل">
                </div>
              }
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                <input type="text" [(ngModel)]="formData.phone"
                       class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="01xxxxxxxxx">
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">العمر *</label>
                  <input type="number" [(ngModel)]="formData.age" min="16"
                         class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">السنة الدراسية *</label>
                  <select [(ngModel)]="formData.year"
                          class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option [ngValue]="1">السنة الأولى</option>
                    <option [ngValue]="2">السنة الثانية</option>
                    <option [ngValue]="3">السنة الثالثة</option>
                    <option [ngValue]="4">السنة الرابعة</option>
                    <option [ngValue]="5">السنة الخامسة</option>
                    <option [ngValue]="6">السنة السادسة</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">التخصص *</label>
                <input type="text" [(ngModel)]="formData.major"
                       class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="مثال: علوم الحاسب">
              </div>
              
              @if (errorMessage) {
                <div class="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                  {{ errorMessage }}
                </div>
              }
              
              <div class="flex gap-3 pt-4">
                <button (click)="save()" [disabled]="saving"
                        class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50">
                  {{ saving ? 'جاري الحفظ...' : (editingStudent ? 'تحديث' : 'حفظ') }}
                </button>
                <button (click)="closeModal()" class="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50">
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  showModal = false;
  editingStudent: Student | null = null;
  formData: CreateStudentRequest = this.getEmptyForm();
  saving = false;
  errorMessage = '';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (students) => this.students = students || [],
      error: (err) => {
        console.error('Error loading students:', err);
        this.students = [];
      }
    });
  }

  openModal() {
    this.editingStudent = null;
    this.formData = this.getEmptyForm();
    this.errorMessage = '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingStudent = null;
    this.formData = this.getEmptyForm();
    this.errorMessage = '';
  }

  edit(student: Student) {
    this.editingStudent = student;
    this.formData = {
      name: student.name,
      email: student.email,
      password: '',
      phone: student.phone || '',
      age: student.age,
      major: student.major,
      year: student.year
    };
    this.errorMessage = '';
    this.showModal = true;
  }

  save() {
    // Validation
    if (!this.formData.name || !this.formData.email || !this.formData.major) {
      this.errorMessage = 'يرجى ملء جميع الحقول المطلوبة';
      return;
    }
    if (!this.editingStudent && (!this.formData.password || this.formData.password.length < 6)) {
      this.errorMessage = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
      return;
    }
    if (this.formData.age < 16) {
      this.errorMessage = 'العمر يجب أن يكون 16 سنة على الأقل';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const request = { ...this.formData };
    if (this.editingStudent) {
      // For update, use existing password if not changed
      if (!request.password) {
        request.password = 'unchanged123'; // Backend should handle this
      }
    }

    const operation = this.editingStudent
      ? this.studentService.update(this.editingStudent.id!, request)
      : this.studentService.create(request);

    operation.subscribe({
      next: () => {
        this.loadStudents();
        this.closeModal();
        this.saving = false;
      },
      error: (err) => {
        console.error('Error saving student:', err);
        this.errorMessage = err.error?.message || 'حدث خطأ أثناء الحفظ';
        this.saving = false;
      }
    });
  }

  deleteStudent(student: Student) {
    if (confirm(`هل أنت متأكد من حذف ${student.name}؟`)) {
      this.studentService.delete(student.id!).subscribe({
        next: () => this.loadStudents(),
        error: (err) => console.error('Error deleting student:', err)
      });
    }
  }

  private getEmptyForm(): CreateStudentRequest {
    return {
      name: '',
      email: '',
      password: '',
      phone: '',
      age: 18,
      major: '',
      year: 1
    };
  }
}

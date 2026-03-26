import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'students',
        loadComponent: () => import('./features/students/students.component')
          .then(m => m.StudentsComponent)
      },
      {
        path: 'teachers',
        loadComponent: () => import('./features/teachers/teachers.component')
          .then(m => m.TeachersComponent)
      },
      {
        path: 'courses',
        loadComponent: () => import('./features/courses/courses.component')
          .then(m => m.CoursesComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];

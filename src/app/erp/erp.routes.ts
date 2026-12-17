import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { StudentList } from './students/student-list/student-list';
import { StudentForm } from './students/student-form/student-form';
import { FacultyList } from './teachers/faculty-list';
import { BatchList } from './batches/batch-list';
import { AttendanceTracker } from './attendance/attendance-tracker';
import { FeeLedger } from './fees/fee-ledger';

export const erpRoutes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'students', component: StudentList },
      { path: 'students/new', component: StudentForm },
      { path: 'students/edit/:id', component: StudentForm },
      { path: 'teachers', component: FacultyList },
      { path: 'batches', component: BatchList },
      { path: 'attendance', component: AttendanceTracker },
      { path: 'fees', component: FeeLedger }
    ]
  }
];
